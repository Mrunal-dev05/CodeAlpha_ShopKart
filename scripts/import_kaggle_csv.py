#!/usr/bin/env python3
"""
Clean & import Kaggle Amazon-Products.csv (300K+ products) into amazon_catalogue.json
and optionally load directly into database/shopkart.db.

Usage:
    python3 scripts/import_kaggle_csv.py Amazon-Products.csv --per-category 50 --to-sqlite
"""
import argparse
import json
import os
import re
import sqlite3
import pandas as pd


def clean_price(val):
    if pd.isna(val):
        return None
    nums = re.sub(r"[^\d.]", "", str(val))
    return int(float(nums)) if nums else None


def main():
    parser = argparse.ArgumentParser(description="Import Kaggle Amazon-Products.csv into ShopKart")
    parser.add_argument("csv_path", help="Path to Amazon-Products.csv")
    parser.add_argument("--per-category", type=int, default=50, help="Max items per main_category")
    parser.add_argument("--out", default="database/amazon_catalogue.json", help="Output JSON path")
    parser.add_argument("--to-sqlite", action="store_true", help="Also insert into database/shopkart.db")
    args = parser.parse_args()

    df = pd.read_csv(args.csv_path)
    df["sellingPriceINR"] = df["discount_price"].apply(clean_price)
    df["mrpINR"] = df["actual_price"].apply(clean_price)
    df = df.dropna(subset=["name", "image", "sellingPriceINR", "mrpINR"])
    df = df[df["image"].astype(str).str.startswith("http")]

    sampled = df.groupby("main_category").head(args.per_category)

    catalogue = []
    for idx, row in sampled.iterrows():
        sell = int(row["sellingPriceINR"])
        mrp = max(int(row["mrpINR"]), sell)
        discount = round(((mrp - sell) / mrp) * 100) if mrp > 0 else 0
        try:
            rating = float(row["ratings"]) if pd.notna(row["ratings"]) else 4.2
        except ValueError:
            rating = 4.2
        rc_digits = re.sub(r"[^\d]", "", str(row.get("no_of_ratings", "0")))
        review_count = int(rc_digits) if rc_digits else 45

        catalogue.append({
            "id": 5000 + len(catalogue) + 1,
            "title": str(row["name"]).strip(),
            "brand": str(row["name"]).strip().split()[0],
            "category": str(row["main_category"]).strip(),
            "subCategory": str(row.get("sub_category", "")).strip(),
            "price": sell,
            "mrp": mrp,
            "discountPercent": discount,
            "rating": round(min(5.0, max(1.0, rating)), 1),
            "reviewCount": review_count,
            "image": str(row["image"]).strip(),
        })

    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(catalogue, f, indent=2, ensure_ascii=False)
    print(f"Exported {len(catalogue)} products across {sampled['main_category'].nunique()} domains -> {args.out}")

    if args.to_sqlite:
        db_path = os.path.join("database", "shopkart.db")
        conn = sqlite3.connect(db_path)
        cur = conn.cursor()
        for p in catalogue:
            cur.execute(
                """INSERT OR REPLACE INTO products
                   (id, title, brand, category, price, mrp, rating, review_count, assured, deal_tag, delivery_text, stock, seller, image, variants_json, highlights_json, specs_json, description)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 'Free delivery by Tomorrow', 25, 'Amazon Marketplace Seller', ?, '["Standard"]', '["Verified Marketplace Listing"]', '{}', ?)""",
                (
                    p["id"], p["title"], p["brand"], p["category"], p["price"], p["mrp"],
                    p["rating"], p["reviewCount"], f"{p['discountPercent']}% Off" if p["discountPercent"] else "Top Deal",
                    p["image"], f"{p['category']} · {p['subCategory']}"
                )
            )
        conn.commit()
        conn.close()
        print(f"Inserted {len(catalogue)} products into {db_path}")


if __name__ == "__main__":
    main()
