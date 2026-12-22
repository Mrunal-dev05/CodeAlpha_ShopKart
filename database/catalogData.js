const CATALOG_PRODUCTS = [
  // SMARTPHONES
  {
    id: 1,
    title: "Apple iPhone 16 Pro (256 GB, Desert Titanium)",
    brand: "Apple",
    category: "Smartphones",
    price: 119900,
    mrp: 129900,
    rating: 4.8,
    reviewCount: 14820,
    assured: true,
    dealTag: "Bestseller",
    deliveryText: "Free delivery by Tomorrow, 11 AM",
    stock: 18,
    seller: "SuperComNet Official",
    image: "/images/cat-phone.jpg",
    variants: ["Desert Titanium · 256GB", "Natural Titanium · 256GB", "Black Titanium · 512GB"],
    highlights: [
      "15.93 cm (6.3 inch) Super Retina XDR ProMotion 120Hz Display",
      "48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto Camera",
      "A18 Pro Chip with 6-Core GPU & Hardware Ray Tracing",
      "Grade 5 Titanium Design with Ceramic Shield & USB-C"
    ],
    specs: {
      "Processor": "Apple A18 Pro (3nm)",
      "Display": "6.3\" LTPO Super Retina XDR OLED, 120Hz",
      "Storage": "256 GB NVMe",
      "Camera": "48MP + 48MP + 12MP | 12MP TrueDepth Front",
      "Battery & Charging": "Up to 27 hrs video playback, MagSafe 25W",
      "Warranty": "1 Year Apple India Manufacturer Warranty"
    },
    description: "Engineered from Grade 5 titanium with the groundbreaking A18 Pro chip, Camera Control, and 4K 120 fps Dolby Vision video recording."
  },
  {
    id: 2,
    title: "Samsung Galaxy S25 Ultra 5G (512 GB, Titanium Gray)",
    brand: "Samsung",
    category: "Smartphones",
    price: 129999,
    mrp: 141999,
    rating: 4.7,
    reviewCount: 9410,
    assured: true,
    dealTag: "Top Rated",
    deliveryText: "Free delivery by Tomorrow",
    stock: 14,
    seller: "Samsung India Authorized",
    image: "/images/cat-phone.jpg",
    variants: ["Titanium Gray · 512GB", "Titanium Black · 256GB", "Titanium Blue · 512GB"],
    highlights: [
      "17.27 cm (6.8 inch) Dynamic AMOLED 2X QHD+ Anti-Reflective Display",
      "200MP Quad Telephoto ProVisual Engine + Built-in S Pen",
      "Snapdragon 8 Elite for Galaxy with Galaxy AI Suite",
      "5000 mAh Battery with 45W Super Fast Charging"
    ],
    specs: {
      "Processor": "Snapdragon 8 Elite for Galaxy",
      "RAM / Storage": "12 GB RAM | 512 GB UFS 4.0",
      "Rear Camera": "200MP + 50MP + 50MP + 10MP",
      "Battery": "5000 mAh, 45W Wired + Wireless PowerShare",
      "OS": "Android 15 with One UI 7 (7 Years Updates)"
    },
    description: "The ultimate AI-powered flagship featuring a 200MP sensor, precision Titanium frame, built-in S Pen, and desktop-grade gaming performance."
  },
  {
    id: 3,
    title: "OnePlus 13 5G (16GB RAM, 512GB, Midnight Ocean)",
    brand: "OnePlus",
    category: "Smartphones",
    price: 69999,
    mrp: 76999,
    rating: 4.6,
    reviewCount: 18320,
    assured: true,
    dealTag: "Lightning Deal",
    deliveryText: "Free delivery by Tomorrow",
    stock: 32,
    seller: "RetailNet Official",
    image: "/images/cat-phone.jpg",
    variants: ["Midnight Ocean · 16GB/512GB", "Arctic Dawn · 12GB/256GB", "Black Eclipse · 16GB/512GB"],
    highlights: [
      "6.82-inch 2K ProXDR 120Hz Display with Aqua Touch 2.0",
      "5th-Gen Hasselblad Triple 50MP Camera System",
      "6000 mAh Silicon NanoStack Battery + 100W SUPERVOOC",
      "IP68 & IP69 Dust and Water Resistance Rating"
    ],
    specs: {
      "Processor": "Qualcomm Snapdragon 8 Elite",
      "RAM / Storage": "16 GB LPDDR5X | 512 GB UFS 4.0",
      "Charging": "100W Wired (1-100% in 36 mins) + 50W AIRVOOC",
      "Display": "6.82\" LTPO AMOLED, 4500 nits Peak Brightness"
    },
    description: "Flagship speed meets Hasselblad color science with a massive 6000mAh battery and ultra-fast 100W charging."
  },
  {
    id: 4,
    title: "Google Pixel 9 Pro (256 GB, Obsidian)",
    brand: "Google",
    category: "Smartphones",
    price: 99999,
    mrp: 109999,
    rating: 4.7,
    reviewCount: 6150,
    assured: true,
    dealTag: "Editor's Choice",
    deliveryText: "Free delivery in 2 days",
    stock: 11,
    seller: "SuperComNet Official",
    image: "/images/cat-phone.jpg",
    variants: ["Obsidian · 256GB", "Porcelain · 256GB", "Hazel · 256GB"],
    highlights: [
      "6.3-inch Super Actua LTPO OLED Display (3000 nits)",
      "Pro Triple Rear Camera: 50MP Main + 48MP Ultrawide + 48MP 5x Telephoto",
      "Google Tensor G4 with 16 GB RAM & Gemini AI built-in",
      "7 Years of OS, Security & Pixel Feature Drops"
    ],
    specs: {
      "Processor": "Google Tensor G4 + Titan M2 Security",
      "RAM / Storage": "16 GB RAM | 256 GB",
      "Front Camera": "42MP Dual PD Ultrawide Autofocus",
      "Water Resistance": "IP68 Dust & Water Resistant"
    },
    description: "Compact Pro design packed with Google's sharpest triple camera system and on-device AI intelligence."
  },
  {
    id: 5,
    title: "Nothing Phone (3a) Pro 5G (256 GB, Silver)",
    brand: "Nothing",
    category: "Smartphones",
    price: 29999,
    mrp: 34999,
    rating: 4.5,
    reviewCount: 22490,
    assured: true,
    dealTag: "Deal of the Day",
    deliveryText: "Free delivery by Tomorrow",
    stock: 44,
    seller: "RetailNet Official",
    image: "/images/cat-phone.jpg",
    variants: ["Silver · 256GB", "Black · 128GB", "Black · 256GB"],
    highlights: [
      "Iconic Transparent Back with Programmable Glyph Interface",
      "50MP Periscope Telephoto + 50MP OIS Main Camera",
      "6.77-inch 120Hz Flexible AMOLED Display",
      "Clean Nothing OS 3.1 with Zero Bloatware"
    ],
    specs: {
      "Processor": "Snapdragon 7s Gen 3 5G",
      "RAM / Storage": "12 GB RAM | 256 GB",
      "Battery": "5000 mAh with 50W Fast Charge",
      "OS": "Nothing OS 3.1 (Android 15)"
    },
    description: "Stand-out transparent industrial design paired with a flagship-grade periscope zoom lens and fluid software."
  },

  // LAPTOPS & TABLETS
  {
    id: 6,
    title: "Apple MacBook Air M4 13.6-inch (16GB Unified, 512GB SSD)",
    brand: "Apple",
    category: "Laptops & Tablets",
    price: 114900,
    mrp: 119900,
    rating: 4.9,
    reviewCount: 11230,
    assured: true,
    dealTag: "Bestseller",
    deliveryText: "Free delivery by Tomorrow",
    stock: 19,
    seller: "Apple India Authorized",
    image: "/images/cat-laptop.jpg",
    variants: ["Starlight · 16GB/512GB", "Midnight · 16GB/256GB", "Sky Blue · 16GB/512GB"],
    highlights: [
      "Apple M4 Chip (10-Core CPU, 10-Core GPU, 16-Core Neural Engine)",
      "13.6-inch Liquid Retina Display with 1 Billion Colors",
      "Up to 18 Hours Battery Life in a Silent Fanless Aluminum Body",
      "12MP Center Stage Camera, MagSafe 3 & Dual Thunderbolt 4 Ports"
    ],
    specs: {
      "Processor": "Apple M4 Silicon",
      "Memory / Storage": "16 GB Unified RAM | 512 GB SSD",
      "Weight": "1.24 kg",
      "Battery Life": "Up to 18 hours Apple TV app movie playback",
      "OS": "macOS Sequoia"
    },
    description: "Blazing-fast M4 performance in an impossibly thin, fanless aluminum chassis built for developers, creators, and students."
  },
  {
    id: 7,
    title: "ASUS ROG Zephyrus G16 OLED Gaming Laptop (RTX 4070, 32GB/1TB)",
    brand: "ASUS",
    category: "Laptops & Tablets",
    price: 179990,
    mrp: 209990,
    rating: 4.7,
    reviewCount: 3890,
    assured: true,
    dealTag: "Creator Choice",
    deliveryText: "Free delivery in 2 days",
    stock: 7,
    seller: "ASUS Exclusive Store",
    image: "/images/cat-laptop.jpg",
    variants: ["Eclipse Gray · RTX 4070", "Platinum White · RTX 4060"],
    highlights: [
      "16-inch 2.5K 240Hz ROG Nebula OLED Display (0.2ms, G-SYNC)",
      "Intel Core Ultra 9 185H + NVIDIA GeForce RTX 4070 8GB",
      "CNC-Milled Aluminum Chassis — Only 1.49 cm Thin & 1.85 kg",
      "Slash Lighting Array & 6-Speaker Dolby Atmos Audio"
    ],
    specs: {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA GeForce RTX 4070 8GB GDDR6",
      "RAM / SSD": "32 GB LPDDR5X | 1 TB PCIe 4.0 NVMe",
      "Display": "16\" 2560x1600 OLED 240Hz 100% DCI-P3"
    },
    description: "CNC aluminum stealth gaming powerhouse with a breathtaking 240Hz OLED screen and liquid metal cooling."
  },
  {
    id: 8,
    title: "Lenovo ThinkPad X1 Carbon Gen 12 (Core Ultra 7, 16GB/1TB)",
    brand: "Lenovo",
    category: "Laptops & Tablets",
    price: 144990,
    mrp: 174990,
    rating: 4.8,
    reviewCount: 2140,
    assured: true,
    dealTag: "Business Pro",
    deliveryText: "Free delivery in 2 days",
    stock: 10,
    seller: "Lenovo India Official",
    image: "/images/cat-laptop.jpg",
    variants: ["Deep Black · 16GB/1TB", "Deep Black · 32GB/1TB"],
    highlights: [
      "Ultra-light 1.09 kg Carbon Fiber MIL-STD-810H Certified Chassis",
      "14-inch WUXGA Anti-Glare 100% sRGB IPS Display",
      "Legendary Backlit ThinkPad Keyboard with TrackPoint",
      "Dual Thunderbolt 4, HDMI 2.1, Wi-Fi 6E & IR Privacy Shutter"
    ],
    specs: {
      "Processor": "Intel Core Ultra 7 155U vPro",
      "Memory / Storage": "16 GB LPDDR5x | 1 TB Gen4 SSD",
      "Weight": "1.09 kg",
      "Warranty": "3 Years Premier Onsite Support"
    },
    description: "Featherweight carbon-fiber engineering laptop renowned for its tactile keyboard, enterprise security, and all-day endurance."
  },
  {
    id: 9,
    title: "HP Victus 15 Gaming Laptop (Ryzen 7 7840HS, RTX 4060, 16GB)",
    brand: "HP",
    category: "Laptops & Tablets",
    price: 79990,
    mrp: 98500,
    rating: 4.4,
    reviewCount: 15620,
    assured: true,
    dealTag: "19% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 28,
    seller: "RetailNet Official",
    image: "/images/cat-laptop.jpg",
    variants: ["Mica Silver · RTX 4060", "Performance Blue · RTX 4050"],
    highlights: [
      "AMD Ryzen 7 7840HS 8-Core Processor up to 5.1 GHz",
      "NVIDIA GeForce RTX 4060 8GB Dedicated Graphics",
      "15.6-inch FHD 144Hz Anti-Glare Micro-Edge Display",
      "B&O Tuned Dual Speakers & Backlit Full-Size Keyboard"
    ],
    specs: {
      "Processor": "AMD Ryzen 7 7840HS",
      "Graphics": "NVIDIA RTX 4060 8GB GDDR6",
      "RAM / SSD": "16 GB DDR5 | 512 GB NVMe SSD",
      "OS": "Windows 11 Home + MS Office 2024"
    },
    description: "High-value 144Hz gaming and coding laptop delivering smooth AAA frame rates and fast compilation times."
  },
  {
    id: 10,
    title: "Apple iPad Air M3 11-inch Wi-Fi (256 GB, Space Gray)",
    brand: "Apple",
    category: "Laptops & Tablets",
    price: 64900,
    mrp: 69900,
    rating: 4.8,
    reviewCount: 8910,
    assured: true,
    dealTag: "Student Pick",
    deliveryText: "Free delivery by Tomorrow",
    stock: 22,
    seller: "Apple India Authorized",
    image: "/images/cat-laptop.jpg",
    variants: ["Space Gray · 256GB", "Blue · 128GB", "Starlight · 256GB"],
    highlights: [
      "11-inch Liquid Retina Display with P3 Wide Color & True Tone",
      "Supercharged by Apple M3 Chip for Multitasking & Creativity",
      "Supports Apple Pencil Pro & Magic Keyboard",
      "Landscape 12MP Ultra Wide Front Camera with Center Stage"
    ],
    specs: {
      "Chip": "Apple M3 (8-Core CPU, 9-Core GPU)",
      "Storage": "256 GB",
      "Connectivity": "Wi-Fi 6E, USB-C",
      "Biometrics": "Touch ID in Top Button"
    },
    description: "Portable creative canvas powered by Apple M3—ideal for digital notes, sketching, video editing, and streaming."
  },

  // AUDIO & WEARABLES
  {
    id: 11,
    title: "Sony WH-1000XM5 Wireless Industry-Leading ANC Headphones",
    brand: "Sony",
    category: "Audio & Wearables",
    price: 24990,
    mrp: 34990,
    rating: 4.7,
    reviewCount: 31400,
    assured: true,
    dealTag: "29% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 35,
    seller: "Sony Center Official",
    image: "/images/cat-audio.jpg",
    variants: ["Matte Black", "Platinum Silver", "Midnight Blue"],
    highlights: [
      "8 Microphones & Auto NC Optimizer for Best-in-Class ANC",
      "30 Hours Battery Life + 3-Min Quick Charge = 3 Hours Playback",
      "Multipoint Bluetooth 5.2 & LDAC Hi-Res Wireless Audio",
      "Crystal-Clear Hands-Free Calling with Precise Voice Pickup"
    ],
    specs: {
      "Driver Unit": "30mm Carbon Fiber Composite",
      "Battery Life": "30 hrs (ANC ON) / 40 hrs (ANC OFF)",
      "Weight": "250 g",
      "Case": "Collapsible Carrying Case Included"
    },
    description: "Silence the city with Sony's dual-processor noise cancellation, plush soft-fit leather earcups, and studio-grade clarity."
  },
  {
    id: 12,
    title: "Apple AirPods Pro (2nd Gen, USB-C MagSafe Charging Case)",
    brand: "Apple",
    category: "Audio & Wearables",
    price: 19990,
    mrp: 24900,
    rating: 4.8,
    reviewCount: 42100,
    assured: true,
    dealTag: "Bestseller",
    deliveryText: "Free delivery by Tomorrow",
    stock: 50,
    seller: "SuperComNet Official",
    image: "/images/cat-audio.jpg",
    variants: ["White · USB-C MagSafe"],
    highlights: [
      "H2 Apple Silicon with 2x Stronger Active Noise Cancellation",
      "Adaptive Audio, Conversation Awareness & Personalized Spatial Audio",
      "IP54 Dust, Sweat & Water Resistant Earbuds and Case",
      "Precision Finding U1 Chip & Built-in Case Speaker"
    ],
    specs: {
      "Chip": "Apple H2 Headphone Chip",
      "Listening Time": "6 hrs (buds) / 30 hrs (with case)",
      "Charging": "USB-C, MagSafe, Apple Watch & Qi",
      "Ear Tips": "XS, S, M, L Silicone Tips Included"
    },
    description: "Rich acoustic detail with intelligent noise control that dynamically adapts to your surroundings all day long."
  },
  {
    id: 13,
    title: "Apple Watch Ultra 2 GPS + Cellular (49mm Titanium Case)",
    brand: "Apple",
    category: "Audio & Wearables",
    price: 84900,
    mrp: 89900,
    rating: 4.8,
    reviewCount: 5230,
    assured: true,
    dealTag: "Flagship",
    deliveryText: "Free delivery in 2 days",
    stock: 12,
    seller: "Apple India Authorized",
    image: "/images/cat-audio.jpg",
    variants: ["Natural Titanium · Ocean Band", "Black Titanium · Alpine Loop"],
    highlights: [
      "49mm Aerospace-Grade Titanium Case with Flat Sapphire Crystal",
      "3000-Nit Always-On Retina Display — Brightest Apple Watch Ever",
      "Dual-Frequency Precision GPS, Depth Gauge & 100m Water Resistance",
      "Up to 36 Hours Normal Use (72 Hours in Low Power Mode)"
    ],
    specs: {
      "Chip": "S9 SiP with Double Tap Gesture",
      "Health Sensors": "ECG, Blood Oxygen, Temperature, Sleep Apnea",
      "Connectivity": "LTE Cellular + Wi-Fi + Precision GPS",
      "Water Rating": "EN13319 Certified to 40m Recreational Diving"
    },
    description: "Built for endurance athletes, divers, and explorers with rugged titanium durability and multi-day battery life."
  },
  {
    id: 14,
    title: "boAt Nirvana Ion ANC Pro True Wireless Earbuds (120H Playback)",
    brand: "boAt",
    category: "Audio & Wearables",
    price: 2299,
    mrp: 7990,
    rating: 4.3,
    reviewCount: 68450,
    assured: true,
    dealTag: "71% Off · Hot",
    deliveryText: "Free delivery by Tomorrow",
    stock: 120,
    seller: "Imagine Marketing Official",
    image: "/images/cat-audio.jpg",
    variants: ["Charcoal Black", "Ivory White", "Sage Green"],
    highlights: [
      "Up to 32dB Active Noise Cancellation + Hi-Res LDAC Audio",
      "Massive 120 Hours Total Playback with ASAP Fast Charge",
      "Quad Mics with ENx Tech for Clear Outdoor Calls",
      "60ms BEAST Mode Low Latency for Mobile Gaming"
    ],
    specs: {
      "Bluetooth": "v5.3 with Dual-Device Multipoint",
      "Playback": "24 hrs per charge / 120 hrs total",
      "Water Resistance": "IPX4 Splash Resistant",
      "Warranty": "1 Year boAt India Warranty"
    },
    description: "India's favorite value ANC earbuds with marathon 120-hour battery life, punchy bass, and LDAC hi-res sound."
  },
  {
    id: 15,
    title: "Samsung Galaxy Watch 7 Bluetooth (44mm, Graphite)",
    brand: "Samsung",
    category: "Audio & Wearables",
    price: 26999,
    mrp: 32999,
    rating: 4.5,
    reviewCount: 7820,
    assured: true,
    dealTag: "18% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 27,
    seller: "Samsung India Authorized",
    image: "/images/cat-audio.jpg",
    variants: ["Graphite · 44mm", "Silver · 44mm", "Cream · 40mm"],
    highlights: [
      "3nm 5-Core Exynos W1000 Processor for Snappy Wear OS 5",
      "Enhanced BioActive Sensor with Energy Score & Sleep Coaching",
      "Dual-Frequency L1+L5 GPS for Accurate City Run Tracking",
      "Sapphire Crystal Glass with 5ATM + IP68 Durability"
    ],
    specs: {
      "Display": "1.5\" Super AMOLED 480x480",
      "Storage": "32 GB Internal Storage",
      "Sensors": "BIA Body Composition, ECG, BP, Heart Rate",
      "Compatibility": "Android 11 or higher"
    },
    description: "AI-powered daily wellness companion with ultra-accurate dual-band GPS and body composition tracking."
  },

  // FASHION & FOOTWEAR
  {
    id: 16,
    title: "Nike Air Zoom Pegasus 41 Road Running Shoes (White/Cobalt)",
    brand: "Nike",
    category: "Fashion & Footwear",
    price: 9995,
    mrp: 11895,
    rating: 4.6,
    reviewCount: 12340,
    assured: true,
    dealTag: "Trending",
    deliveryText: "Free delivery by Tomorrow",
    stock: 40,
    seller: "Nike India Authorized",
    image: "/images/cat-fashion.jpg",
    variants: ["UK 8 · White/Cobalt", "UK 9 · White/Cobalt", "UK 10 · Triple Black"],
    highlights: [
      "All-New ReactX Foam Midsole — 13% More Responsive Energy Return",
      "Dual Air Zoom Units in Forefoot and Heel for Springy Strides",
      "Breathable Engineered Mesh Upper for Cool All-Day Comfort",
      "Waffle-Inspired Rubber Outsole for Multi-Surface Traction"
    ],
    specs: {
      "Upper Material": "Engineered Mesh",
      "Midsole": "ReactX Foam + Dual Air Zoom",
      "Drop": "10mm Heel-to-Toe",
      "Return Policy": "14 Days Easy Size Exchange"
    },
    description: "Responsive daily road runners engineered with ReactX foam and dual Air Zoom units for marathon training or everyday wear."
  },
  {
    id: 17,
    title: "Adidas Ultraboost Light Running Sneakers (Cloud White)",
    brand: "Adidas",
    category: "Fashion & Footwear",
    price: 12499,
    mrp: 18999,
    rating: 4.7,
    reviewCount: 9120,
    assured: true,
    dealTag: "34% Off",
    deliveryText: "Free delivery in 2 days",
    stock: 25,
    seller: "Adidas India Official",
    image: "/images/cat-fashion.jpg",
    variants: ["UK 8 · Cloud White", "UK 9 · Cloud White", "UK 10 · Core Black"],
    highlights: [
      "30% Lighter BOOST Midsole Material for Effortless Cushioning",
      "Sock-Like PRIMEKNIT+ Forged Upper Adapts to Your Foot",
      "Continental Rubber Outsole for Superior Wet & Dry Grip",
      "Linear Energy Push System for Crisp Toe-Off"
    ],
    specs: {
      "Fit": "Regular Athletic Fit",
      "Outsole": "Continental Better Rubber",
      "Closure": "Lace-Up",
      "Care": "Wipe with clean dry cloth"
    },
    description: "Our lightest Ultraboost ever—delivering cloud-like cushioning and locked-in Primeknit comfort from morning runs to city commutes."
  },
  {
    id: 18,
    title: "Fossil Minimalist Brown Leather Analog Watch (44mm)",
    brand: "Fossil",
    category: "Fashion & Footwear",
    price: 7495,
    mrp: 12495,
    rating: 4.5,
    reviewCount: 19870,
    assured: true,
    dealTag: "40% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 33,
    seller: "Fossil India Official",
    image: "/images/cat-fashion.jpg",
    variants: ["Silver Dial · Tan Leather", "Black Dial · Espresso Leather"],
    highlights: [
      "Ultra-Slim 8mm Brushed Stainless Steel Case",
      "Genuine LiteHide Saddle Brown Leather Interchangeable Strap",
      "Precision Three-Hand Japanese Quartz Movement",
      "5 ATM Water Resistance (Safe for Swimming & Showers)"
    ],
    specs: {
      "Case Diameter": "44 mm",
      "Strap Width": "22 mm Genuine Leather",
      "Crystal": "Hardened Mineral Glass",
      "Warranty": "2 Years Fossil International Warranty"
    },
    description: "Timeless minimalist dress watch with a clean sunray dial and supple tan leather strap that pairs effortlessly with formals or casuals."
  },
  {
    id: 19,
    title: "Levi's 511 Slim Fit Stretch Denim Jeans (Dark Indigo)",
    brand: "Levi's",
    category: "Fashion & Footwear",
    price: 2399,
    mrp: 4199,
    rating: 4.4,
    reviewCount: 34200,
    assured: true,
    dealTag: "43% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 65,
    seller: "Levi Strauss India",
    image: "/images/cat-fashion.jpg",
    variants: ["Size 30 · Dark Indigo", "Size 32 · Dark Indigo", "Size 34 · Charcoal"],
    highlights: [
      "Iconic Modern Slim Fit with Room to Move",
      "Levi's Flex Eco Performance Stretch Denim (98% Cotton, 2% Elastane)",
      "Sits Below Waist with Slim Leg Opening",
      "Reinforced Classic 5-Pocket Styling & Copper Rivets"
    ],
    specs: {
      "Fit": "511 Slim Fit",
      "Fabric": "98% Cotton, 2% Elastane",
      "Wash": "Dark Indigo Clean Rinse",
      "Return Policy": "14 Days Free Exchange"
    },
    description: "The go-to slim-fit jean crafted with all-day stretch comfort and authentic Levi's durability."
  },

  // HOME APPLIANCES
  {
    id: 20,
    title: "Breville Barista Express Stainless Steel Espresso Machine",
    brand: "Breville",
    category: "Home Appliances",
    price: 58990,
    mrp: 72990,
    rating: 4.8,
    reviewCount: 4120,
    assured: true,
    dealTag: "Barista Grade",
    deliveryText: "Free delivery in 2 days",
    stock: 9,
    seller: "KitchenCraft India",
    image: "/images/cat-appliance.jpg",
    variants: ["Brushed Stainless Steel", "Black Truffle"],
    highlights: [
      "Integrated Conical Burr Grinder with 16 Precision Grind Settings",
      "Digital PID Temperature Control & 15-Bar Italian Pump",
      "Manual Microfoam Steam Wand for Café-Quality Latte Art",
      "Built-In Pressure Gauge & 2L Removable Water Tank"
    ],
    specs: {
      "Power": "1600 Watts (220-240V Indian Plug)",
      "Bean Hopper": "250 g Capacity",
      "Portafilter": "54mm Commercial Stainless Steel",
      "Warranty": "2 Years Brand Warranty"
    },
    description: "Go from fresh coffee beans to rich, syrupy espresso in under a minute with built-in grinding, PID thermal stability, and microfoam steaming."
  },
  {
    id: 21,
    title: "Philips Digital Air Fryer XL 6.2L with Rapid Air Technology",
    brand: "Philips",
    category: "Home Appliances",
    price: 9499,
    mrp: 14995,
    rating: 4.6,
    reviewCount: 27890,
    assured: true,
    dealTag: "37% Off · Bestseller",
    deliveryText: "Free delivery by Tomorrow",
    stock: 46,
    seller: "Philips Domestic Appliances",
    image: "/images/cat-appliance.jpg",
    variants: ["6.2L XL · Stainless/Black", "4.1L · Matte Black"],
    highlights: [
      "Fry, Bake, Grill & Roast with Up to 90% Less Fat",
      "Patented Starfish Rapid Air Design for Even Crispy Results",
      "Touch Screen with 7 One-Touch Presets & Keep Warm Mode",
      "Dishwasher-Safe Non-Stick QuickClean Basket"
    ],
    specs: {
      "Capacity": "6.2 Litres (Serves 4–5 People)",
      "Wattage": "2000W Fast Heating",
      "Temperature Range": "80°C – 200°C",
      "Warranty": "2 Years Worldwide Warranty"
    },
    description: "Family-sized XL digital air fryer that delivers golden crispy snacks and roasted meals in half the time with minimal oil."
  },
  {
    id: 22,
    title: "Dyson V12 Detect Slim Cordless Vacuum Cleaner (Laser Fluffy)",
    brand: "Dyson",
    category: "Home Appliances",
    price: 45900,
    mrp: 55900,
    rating: 4.7,
    reviewCount: 6540,
    assured: true,
    dealTag: "18% Off",
    deliveryText: "Free delivery in 2 days",
    stock: 13,
    seller: "Dyson India Official",
    image: "/images/cat-appliance.jpg",
    variants: ["Yellow/Nickel · Absolute", "Prussian Blue · Submarine"],
    highlights: [
      "Fluffy Optic Cleaner Head Illuminates Invisible Microscopic Dust",
      "Piezo Sensor Counts & Sizes Dust Particles Live on LCD Screen",
      "Up to 60 Minutes Fade-Free Suction with Click-In Battery",
      "Whole-Machine HEPA Filtration Traps 99.99% of Particles"
    ],
    specs: {
      "Suction Power": "150 Air Watts",
      "Weight": "2.2 kg Ultra-Light",
      "Run Time": "Up to 60 mins (Eco Mode)",
      "Warranty": "2 Years Dyson Home Service"
    },
    description: "Dyson's lightest intelligent cordless vacuum with laser dust detection and real-time scientific proof of a deep clean."
  },
  {
    id: 23,
    title: "LG 55-inch C4 4K OLED Evo Smart WebOS TV (120Hz Dolby Vision)",
    brand: "LG",
    category: "Home Appliances",
    price: 124990,
    mrp: 189990,
    rating: 4.8,
    reviewCount: 5890,
    assured: true,
    dealTag: "34% Off · Festival Deal",
    deliveryText: "Free scheduled delivery + Free Wall Mount",
    stock: 8,
    seller: "LG Electronics India",
    image: "/images/cat-appliance.jpg",
    variants: ["55-inch 4K OLED", "65-inch 4K OLED"],
    highlights: [
      "Self-Lit OLED Evo Pixels for Infinite Contrast & Perfect Blacks",
      "α9 AI Processor 4K Gen7 with Brightness Booster",
      "4x HDMI 2.1 Ports, 144Hz VRR, NVIDIA G-SYNC & FreeSync",
      "Dolby Vision IQ, Filmmaker Mode & 40W Dolby Atmos Sound"
    ],
    specs: {
      "Resolution": "3840 x 2160 4K Ultra HD OLED",
      "Refresh Rate": "120Hz Native (Up to 144Hz PC)",
      "Smart OS": "webOS 24 with Magic Remote",
      "Warranty": "3 Years Comprehensive Panel Warranty"
    },
    description: "Reference-grade 4K OLED cinema and gaming display delivering razor-sharp contrast, ultra-low input lag, and sleek zero-bezel elegance."
  },

  // GAMING & CAMERAS
  {
    id: 24,
    title: "Sony PlayStation 5 Slim Console (1TB SSD, Disc Edition)",
    brand: "Sony",
    category: "Gaming & Cameras",
    price: 49990,
    mrp: 54990,
    rating: 4.9,
    reviewCount: 24500,
    assured: true,
    dealTag: "Bestseller",
    deliveryText: "Free delivery by Tomorrow",
    stock: 16,
    seller: "Sony Center Official",
    image: "/images/cat-gaming.jpg",
    variants: ["Disc Edition · 1TB", "Digital Edition · 1TB"],
    highlights: [
      "30% Slimmer Chassis with Built-In 1TB Ultra-High Speed SSD",
      "4K 120Hz Ray-Traced Gaming with HDR & Tempest 3D AudioTech",
      "Includes DualSense Wireless Controller with Haptic Feedback",
      "Backward Compatible with 4,000+ PS4 Titles"
    ],
    specs: {
      "Storage": "1 TB Custom NVMe SSD",
      "Video Output": "4K 120Hz / 8K Ready via HDMI 2.1",
      "Optical Drive": "Ultra HD Blu-ray Disc Drive",
      "Warranty": "1 Year Sony India Official Warranty"
    },
    description: "Experience lightning-fast load times and deeply immersive haptic feedback in Sony's sleeker 1TB PlayStation 5 Slim."
  },
  {
    id: 25,
    title: "Sony Alpha ZV-E10 II Mirrorless Vlog Camera (16-50mm Kit)",
    brand: "Sony",
    category: "Gaming & Cameras",
    price: 84990,
    mrp: 94990,
    rating: 4.7,
    reviewCount: 3420,
    assured: true,
    dealTag: "Creator Kit",
    deliveryText: "Free delivery in 2 days",
    stock: 11,
    seller: "Sony Center Official",
    image: "/images/cat-gaming.jpg",
    variants: ["Black · 16-50mm Power Zoom", "White · Body Only"],
    highlights: [
      "26MP APS-C Exmor R CMOS Sensor with BIONZ XR Engine",
      "4K 60p 10-Bit 4:2:2 Video with Real-Time Eye AF",
      "Built-In Directional 3-Capsule Mic + Windscreen & Flip Screen",
      "Product Showcase Mode & Cinematic Vlog Presets"
    ],
    specs: {
      "Sensor": "26.0 MP APS-C Exmor R",
      "Video": "4K 60fps 10-bit / S-Log3 / S-Cinetone",
      "Mount": "Sony E-Mount Interchangeable Lens",
      "Weight": "377 g (Body with Battery)"
    },
    description: "Compact interchangeable-lens powerhouse crafted for YouTubers, filmmakers, and photographers demanding 10-bit 4K cinematic quality."
  },
  {
    id: 26,
    title: "Keychron K2 Pro Wireless QMK/VIA Mechanical Keyboard (RGB)",
    brand: "Keychron",
    category: "Gaming & Cameras",
    price: 9999,
    mrp: 12499,
    rating: 4.7,
    reviewCount: 8120,
    assured: true,
    dealTag: "Dev Favorite",
    deliveryText: "Free delivery by Tomorrow",
    stock: 29,
    seller: "Meckeys Authorized",
    image: "/images/cat-gaming.jpg",
    variants: ["Gateron Brown Tactile · Aluminum", "Gateron Red Linear · Aluminum"],
    highlights: [
      "75% Compact Layout with Full QMK & VIA Key Remapping",
      "Hot-Swappable PCB + Double-Shot PBT Keycaps + Acoustic Foam",
      "Connects up to 3 Devices via Bluetooth 5.1 or Wired USB-C",
      "Dedicated macOS & Windows Toggle Switch + South-Facing RGB"
    ],
    specs: {
      "Battery": "4000 mAh (Up to 100 hrs backlit off)",
      "Frame": "CNC Machined Aluminum Bezel",
      "Switches": "Pre-lubed Keychron K Pro Mechanical",
      "Polling Rate": "1000 Hz Wired Mode"
    },
    description: "Thocky, customizable wireless mechanical keyboard built for marathon coding sessions and crisp gaming responsiveness."
  },
  {
    id: 27,
    title: "Logitech G Pro X Superlight 2 Wireless Gaming Mouse (60g)",
    brand: "Logitech",
    category: "Gaming & Cameras",
    price: 13495,
    mrp: 16995,
    rating: 4.8,
    reviewCount: 6310,
    assured: true,
    dealTag: "Esports Pro",
    deliveryText: "Free delivery by Tomorrow",
    stock: 21,
    seller: "Logitech G Official",
    image: "/images/cat-gaming.jpg",
    variants: ["Matte Black", "Arctic White", "Magenta"],
    highlights: [
      "Ultra-Lightweight 60g Esports Design with Zero-Additive PTFE Feet",
      "HERO 2 Sensor (32,000 DPI, 500+ IPS) & 4KHz Wireless Polling",
      "LIGHTFORCE Hybrid Optical-Mechanical Crisp Click Switches",
      "95 Hours Battery Life with USB-C Fast Charging"
    ],
    specs: {
      "Weight": "60 grams",
      "Sensor": "HERO 2 Optical (Up to 32,000 DPI)",
      "Connectivity": "LIGHTSPEED 2.4GHz Wireless + USB-C",
      "Warranty": "2 Years Logitech Hardware Warranty"
    },
    description: "Designed with world-champion esports pros for featherweight flick accuracy and sub-millisecond wireless latency."
  },
  {
    id: 28,
    title: "Sony DualSense Wireless Controller (Midnight Black)",
    brand: "Sony",
    category: "Gaming & Cameras",
    price: 5390,
    mrp: 6390,
    rating: 4.7,
    reviewCount: 19430,
    assured: true,
    dealTag: "16% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 54,
    seller: "Sony Center Official",
    image: "/images/cat-gaming.jpg",
    variants: ["Midnight Black", "Galactic White", "Cobalt Blue"],
    highlights: [
      "Immersive Dual-Actuator Haptic Feedback & Adaptive Triggers",
      "Built-In Microphone Array + 3.5mm Headset Jack",
      "Compatible with PS5, Windows PC, Mac, iOS & Android",
      "Create Button for Instant 4K Gameplay Capture"
    ],
    specs: {
      "Connectivity": "Bluetooth 5.1 & USB-C",
      "Sensors": "6-Axis Motion Sensing (Gyro + Accel)",
      "Weight": "280 g",
      "Warranty": "1 Year Sony India Warranty"
    },
    description: "Feel every bowstring tension and road texture with DualSense's adaptive triggers and refined ergonomic grip."
  },

  // ACCESSORIES & SMART HOME
  {
    id: 29,
    title: "Anker Prime 20,000mAh 200W GaN Fast Charging Power Bank",
    brand: "Anker",
    category: "Accessories & Smart Home",
    price: 8999,
    mrp: 12999,
    rating: 4.7,
    reviewCount: 9840,
    assured: true,
    dealTag: "31% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 37,
    seller: "Anker India Official",
    image: "/images/cat-phone.jpg",
    variants: ["Space Black · 20,000mAh 200W", "Space Black · 27,650mAh 250W"],
    highlights: [
      "Massive 200W Total Output — Fast Charges 2 Laptops Simultaneously",
      "Smart Digital TFT Display Shows Real-Time Wattage & Battery Health",
      "100W Rapid Self-Recharge in Just 1 Hour 15 Minutes",
      "Airline-Safe 72Wh Capacity with ActiveShield 2.0 Thermal Guard"
    ],
    specs: {
      "Ports": "2x USB-C (100W each) + 1x USB-A (65W)",
      "Capacity": "20,000 mAh / 72Wh",
      "Weight": "540 g",
      "Warranty": "24 Months Anker India Warranty"
    },
    description: "Pocket-sized desktop power station capable of keeping your MacBook Pro, phone, and earbuds topped up on long flights."
  },
  {
    id: 30,
    title: "Samsung T9 Portable SSD 2TB (USB 3.2 Gen 2x2, 2000MB/s)",
    brand: "Samsung",
    category: "Accessories & Smart Home",
    price: 16499,
    mrp: 24999,
    rating: 4.8,
    reviewCount: 11200,
    assured: true,
    dealTag: "34% Off",
    deliveryText: "Free delivery by Tomorrow",
    stock: 30,
    seller: "Samsung India Authorized",
    image: "/images/cat-laptop.jpg",
    variants: ["2 TB · Carbon Black", "1 TB · Carbon Black", "4 TB · Carbon Black"],
    highlights: [
      "Blistering Sequential Read/Write Speeds up to 2,000 MB/s",
      "Direct 4K ProRes Video Recording for iPhone 16 Pro & Cameras",
      "3-Meter Drop Resistance with Textured Rubberized Grip",
      "AES 256-Bit Hardware Encryption & Dynamic Thermal Guard"
    ],
    specs: {
      "Capacity": "2 TB NVMe",
      "Interface": "USB 3.2 Gen 2x2 (20 Gbps)",
      "Cables Included": "USB-C to C & USB-C to A",
      "Warranty": "5 Years Limited Manufacturer Warranty"
    },
    description: "Rugged, palm-sized high-speed SSD engineered for 4K video editors, photographers, and rapid system backups."
  },
  {
    id: 31,
    title: "Marshall Emberton III Portable Bluetooth Speaker (32H Battery)",
    brand: "Marshall",
    category: "Accessories & Smart Home",
    price: 15999,
    mrp: 17999,
    rating: 4.7,
    reviewCount: 7410,
    assured: true,
    dealTag: "Iconic Sound",
    deliveryText: "Free delivery by Tomorrow",
    stock: 23,
    seller: "Marshall Authorized Store",
    image: "/images/cat-audio.jpg",
    variants: ["Black & Brass", "Cream"],
    highlights: [
      "True Stereophonic 360° Multidirectional Signature Marshall Sound",
      "32+ Hours of Portable Playtime on a Single Charge",
      "IP67 Dust & Waterproof Rugged Silicone Design",
      "Built-In Mic for Hands-Free Calls & Bluetooth LE Audio Ready"
    ],
    specs: {
      "Amplifiers": "Two 38W Class D Amplifiers",
      "Waterproof": "IP67 (1m submersion for 30 mins)",
      "Weight": "670 g",
      "Charging": "20 mins quick charge = 6 hrs playtime"
    },
    description: "Rock-and-roll heritage meets modern portability with rich 360-degree acoustics and weatherproof durability."
  },
  {
    id: 32,
    title: "Amazon Kindle Paperwhite (16 GB, 7-inch Glare-Free Display)",
    brand: "Amazon",
    category: "Accessories & Smart Home",
    price: 14999,
    mrp: 16999,
    rating: 4.7,
    reviewCount: 38900,
    assured: true,
    dealTag: "Reader's Pick",
    deliveryText: "Free delivery by Tomorrow",
    stock: 41,
    seller: "Clicktech Retail",
    image: "/images/cat-laptop.jpg",
    variants: ["Black · 16GB", "Jade · 16GB", "Raspberry · 16GB"],
    highlights: [
      "7-inch 300 PPI High-Contrast Glare-Free Paperwhite Display",
      "25% Faster Page Turns & Adjustable Warm Light for Night Reading",
      "Up to 12 Weeks of Battery Life via Single USB-C Charge",
      "IPX8 Waterproof — Read Worry-Free by the Pool or Beach"
    ],
    specs: {
      "Storage": "16 GB (Holds Thousands of Books)",
      "Weight": "211 g",
      "Display": "7\" Flush-Front E-Ink Carta 1300",
      "Warranty": "1 Year Manufacturer Warranty"
    },
    description: "Distraction-free reading with razor-sharp paper-like text, weeks-long battery life, and warm adjustable lighting."
  }
,
  {"id": 33, "title": "Xiaomi 15 Ultra 5G (512 GB, Leica Silver Chrome)", "brand": "Xiaomi", "category": "Smartphones", "price": 109999, "mrp": 119999, "rating": 4.7, "reviewCount": 4280, "assured": true, "dealTag": "Leica Optics", "deliveryText": "Free delivery by Tomorrow", "stock": 9, "seller": "Xiaomi India Official", "variants": ["Silver Chrome · 512GB", "Obsidian Black · 512GB"], "highlights": ["Leica Summilux 1-inch Main + 200MP Periscope Telephoto", "Snapdragon 8 Elite + 5410mAh 90W HyperCharge", "6.73\" WQHD+ 120Hz LTPO AMOLED Display", "IP68 Ceramic & Aerospace Aluminum Build"], "specs": {"Processor": "Snapdragon 8 Elite", "Camera": "50MP 1-inch + 200MP Periscope Leica", "Storage": "16GB / 512GB", "Warranty": "1 Year Brand Warranty"}, "description": "Co-engineered with Leica for optical-grade mobile photography and flagship titanium-inspired craftsmanship.", "image": "/images/cat-phone.jpg"},
  {"id": 34, "title": "Samsung Galaxy Z Fold 6 5G (512 GB, Crafted Black)", "brand": "Samsung", "category": "Smartphones", "price": 154999, "mrp": 176999, "rating": 4.7, "reviewCount": 3190, "assured": true, "dealTag": "Exclusive Fold", "deliveryText": "Free delivery by Tomorrow", "stock": 6, "seller": "Samsung India Authorized", "variants": ["Crafted Black · 512GB", "Silver Shadow · 256GB"], "highlights": ["7.6\" Dynamic AMOLED 2X Unfolded Tablet Display", "Ultra-Slim Armor Aluminum Hinge & IP48 Rating", "Galaxy AI Interpreter, Note Assist & Sketch-to-Image", "Snapdragon 8 Gen 3 for Galaxy with Vapor Chamber"], "specs": {"Main Screen": "7.6\" 120Hz AMOLED", "RAM / Storage": "12 GB | 512 GB", "Weight": "239 g", "Warranty": "1 Year Samsung Care"}, "description": "Pocketable workstation that unfolds into a 7.6-inch cinema and multitasking canvas.", "image": "/images/cat-phone.jpg"},
  {"id": 35, "title": "Apple MacBook Pro 14-inch M4 Pro (24GB Unified, 1TB SSD)", "brand": "Apple", "category": "Laptops & Tablets", "price": 199900, "mrp": 214900, "rating": 4.9, "reviewCount": 5640, "assured": true, "dealTag": "Pro Flagship", "deliveryText": "Free delivery by Tomorrow", "stock": 7, "seller": "Apple India Authorized", "variants": ["Space Black · 24GB/1TB", "Silver · 24GB/1TB"], "highlights": ["Apple M4 Pro (14-Core CPU, 20-Core GPU) with Ray Tracing", "14.2\" Liquid Retina XDR Nano-Texture 1600-Nit Display", "3x Thunderbolt 5 Ports, HDMI 2.1 & SDXC Card Slot", "Up to 22 Hours Battery Life & Studio 6-Speaker System"], "specs": {"Chip": "Apple M4 Pro", "Memory / SSD": "24 GB Unified | 1 TB SSD", "Display": "14.2\" Mini-LED 120Hz ProMotion", "Weight": "1.60 kg"}, "description": "Uncompromising studio-grade performance in Space Black anodized aluminum for AI engineers and filmmakers.", "image": "/images/cat-laptop.jpg"},
  {"id": 36, "title": "Dell XPS 14 OLED (Core Ultra 7, RTX 4050, 32GB/1TB)", "brand": "Dell", "category": "Laptops & Tablets", "price": 168990, "mrp": 194990, "rating": 4.6, "reviewCount": 1980, "assured": true, "dealTag": "CNC Aluminum", "deliveryText": "Free delivery in 2 days", "stock": 8, "seller": "Dell Exclusive India", "variants": ["Platinum · 32GB/1TB", "Graphite · 32GB/1TB"], "highlights": ["14.5\" 3.2K InfinityEdge OLED Touch Display", "CNC Machined Aluminum & Gorilla Glass 3 Palm Rest", "Seamless Glass Haptic Touchpad & Capacitive Touch Bar", "Quad-Speaker Studio Sound Tuned by Jack Joseph Puig"], "specs": {"CPU": "Intel Core Ultra 7 155H", "GPU": "NVIDIA RTX 4050 6GB", "RAM / SSD": "32 GB LPDDR5x | 1 TB", "OS": "Windows 11 Pro"}, "description": "Sculpted minimalist luxury ultrabook blending an edge-to-edge 3.2K OLED panel with dedicated RTX graphics.", "image": "/images/cat-laptop.jpg"},
  {"id": 37, "title": "Samsung Galaxy Tab S10 Ultra 14.6-inch AMOLED (512GB + S Pen)", "brand": "Samsung", "category": "Laptops & Tablets", "price": 108999, "mrp": 124999, "rating": 4.8, "reviewCount": 2740, "assured": true, "dealTag": "S Pen Included", "deliveryText": "Free delivery by Tomorrow", "stock": 12, "seller": "Samsung India Authorized", "variants": ["Moonstone Gray · 512GB", "Platinum Silver · 256GB"], "highlights": ["Massive 14.6\" Dynamic AMOLED 2X Anti-Reflection Screen", "IP68 Water-Resistant Tablet & Magnetic S Pen in Box", "11,200 mAh Battery with 45W Super Fast Charging", "Samsung DeX Desktop Mode for Laptop-Class Productivity"], "specs": {"Display": "14.6\" 120Hz AMOLED", "RAM / Storage": "12 GB | 512 GB + microSD", "Thickness": "5.4 mm Ultra-Thin", "Warranty": "1 Year Official"}, "description": "The largest, thinnest pro Android tablet crafted for digital illustrators, architects, and portable cinema.", "image": "/images/cat-laptop.jpg"},
  {"id": 38, "title": "Bose QuietComfort Ultra Wireless Spatial ANC Headphones", "brand": "Bose", "category": "Audio & Wearables", "price": 29990, "mrp": 35900, "rating": 4.7, "reviewCount": 8910, "assured": true, "dealTag": "Immersive Audio", "deliveryText": "Free delivery by Tomorrow", "stock": 17, "seller": "Bose India Official", "variants": ["Black · Spatial ANC", "White Smoke · Spatial ANC", "Sandstone Limited"], "highlights": ["World-Class CustomTune Noise Cancellation", "Breakthrough Bose Immersive Spatial Audio Mode", "24 Hours Battery Life & Luxe Protein-Leather Cushions", "Snapdragon Sound + aptX Adaptive Lossless Support"], "specs": {"Battery": "24 Hours", "Connectivity": "Bluetooth 5.3 Multipoint", "Weight": "252 g", "Warranty": "1 Year Bose India"}, "description": "Acoustic luxury that calibrates noise cancellation and spatial staging to the exact shape of your ears.", "image": "/images/cat-audio.jpg"},
  {"id": 39, "title": "Garmin Fenix 8 Sapphire Solar Titanium Multisport Watch (47mm)", "brand": "Garmin", "category": "Audio & Wearables", "price": 94990, "mrp": 104990, "rating": 4.9, "reviewCount": 1460, "assured": true, "dealTag": "Expedition Grade", "deliveryText": "Free delivery in 2 days", "stock": 5, "seller": "Garmin India Authorized", "variants": ["Carbon Gray DLC Titanium", "Natural Titanium · Chestnut Leather"], "highlights": ["Scratch-Resistant Power Sapphire Solar Charging Lens", "Built-In LED Flashlight, Dive-Rated 40m & Speaker/Mic", "Up to 21 Days Smartwatch Battery with Solar Boost", "Multi-Band SatIQ GPS & Preloaded TopoActive Maps"], "specs": {"Bezel": "Grade 5 Titanium", "Water Rating": "10 ATM / 40m Dive", "Battery": "Up to 21 Days", "Warranty": "2 Years Garmin India"}, "description": "Precision Swiss-inspired adventure timepiece with solar sapphire endurance and offline topographical maps.", "image": "/images/cat-audio.jpg"},
  {"id": 40, "title": "Sennheiser Momentum 4 Wireless Audiophile Headphones (60H)", "brand": "Sennheiser", "category": "Audio & Wearables", "price": 22990, "mrp": 34990, "rating": 4.7, "reviewCount": 11320, "assured": true, "dealTag": "34% Off", "deliveryText": "Free delivery by Tomorrow", "stock": 21, "seller": "Sennheiser Official", "variants": ["Graphite Black", "Special Edition Copper", "Denim"], "highlights": ["42mm Audiophile-Grade German Transducer System", "Class-Leading 60 Hours Playback on a Single Charge", "Adaptive Noise Cancellation & Transparency Mode", "Smart Pause, Auto On/Off & Custom EQ via Smart Control"], "specs": {"Driver": "42mm Dynamic", "Battery": "60 Hours ANC ON", "Codecs": "aptX Adaptive, AAC, SBC", "Warranty": "2 Years Global"}, "description": "Signature German acoustic fidelity paired with marathon 60-hour battery life for effortless long-haul travel.", "image": "/images/cat-audio.jpg"},
  {"id": 41, "title": "Ray-Ban Meta Wayfarer Smart Polarized Sunglasses (Matte Black)", "brand": "Ray-Ban", "category": "Fashion & Footwear", "price": 29900, "mrp": 34900, "rating": 4.7, "reviewCount": 5120, "assured": true, "dealTag": "Smart Luxury", "deliveryText": "Free delivery by Tomorrow", "stock": 14, "seller": "Luxottica India Official", "variants": ["Matte Black · Polarized G15", "Warm Stone · Transitions"], "highlights": ["Iconic Wayfarer Silhouette with Built-in 12MP POV Camera", "Discreet Open-Ear Directional Spatial Speakers", "5-Mic Array for Crisp Calls & Voice Assistant", "Slim Leather Charging Case Provides 36 Hours Total Use"], "specs": {"Frame": "Injected Nylon Matte Black", "Lens": "Polarized UV400", "Storage": "32 GB Internal", "Warranty": "2 Years Luxottica"}, "description": "Timeless Ray-Ban craftsmanship reimagined with invisible open-ear audio and hands-free 12MP capture.", "image": "/images/cat-fashion.jpg"},
  {"id": 42, "title": "Tissot PRX Powermatic 80 Automatic Swiss Watch (Ice Blue, 40mm)", "brand": "Tissot", "category": "Fashion & Footwear", "price": 62500, "mrp": 67500, "rating": 4.9, "reviewCount": 3240, "assured": true, "dealTag": "Swiss Automatic", "deliveryText": "Free insured delivery in 2 days", "stock": 6, "seller": "Ethos Watch Boutiques", "variants": ["Ice Blue Waffle Dial · 40mm", "Deep Navy Dial · 40mm", "Emerald Green · 40mm"], "highlights": ["Swiss Powermatic 80 Automatic Movement (80-Hr Power Reserve)", "Iconic 1978 Integrated Brushed Stainless Steel Bracelet", "Scratch-Resistant Sapphire Crystal with Exhibition Caseback", "100m Water Resistance & Anti-Magnetic Nivachron Spring"], "specs": {"Origin": "Swiss Made", "Case": "40mm 316L Stainless Steel", "Movement": "Automatic Mechanical", "Warranty": "2 Years International"}, "description": "Cult-favorite integrated-bracelet Swiss automatic dress watch with a mesmerizing waffle-textured Ice Blue dial.", "image": "/images/cat-fashion.jpg"},
  {"id": 43, "title": "On Cloudmonster 2 Max-Cushion Swiss Running Shoes (Undyed White)", "brand": "On Running", "category": "Fashion & Footwear", "price": 16999, "mrp": 19999, "rating": 4.8, "reviewCount": 4890, "assured": true, "dealTag": "Swiss Engineered", "deliveryText": "Free delivery by Tomorrow", "stock": 19, "seller": "On Running India", "variants": ["UK 8 · Undyed White/Flame", "UK 9 · Undyed White/Flame", "UK 10 · Triple Black"], "highlights": ["Biggest CloudTec Cushioning Ever for Explosive Energy Return", "Dual-Density Helion Superfoam + Nylon-Blend Speedboard", "Breathable Recycled Mesh Upper with Plush Tongue", "Engineered in Zurich for Road Marathons & All-Day Comfort"], "specs": {"Weight": "295 g", "Drop": "6mm", "Midsole": "Helion Superfoam", "Exchange": "14 Days Free Exchange"}, "description": "Maximalist Swiss-engineered cushioning that turns harsh city pavement into effortless forward momentum.", "image": "/images/cat-fashion.jpg"},
  {"id": 44, "title": "Coach Tabby 26 Quilted Nappa Leather Shoulder Bag (Chalk/Brass)", "brand": "Coach", "category": "Fashion & Footwear", "price": 42900, "mrp": 49500, "rating": 4.8, "reviewCount": 2180, "assured": true, "dealTag": "Luxury Atelier", "deliveryText": "Free luxury gift-box delivery", "stock": 7, "seller": "Coach India Boutique", "variants": ["Chalk / Brass", "Black / Brass", "Warm Taupe"], "highlights": ["Plush Quilted Nappa Leather with Signature Brass C Hardware", "Convertible Leather-Woven Chain Strap (Shoulder or Crossbody)", "Organized Multi-Compartment Interior with Zip Pocket", "Includes Authentic Dust Bag & Care Certificate"], "specs": {"Material": "100% Genuine Nappa Leather", "Dimensions": "26 × 14 × 8 cm", "Hardware": "Brushed Brass", "Authenticity": "100% Brand Verified"}, "description": "Modern archival silhouette crafted in buttery quilted Nappa leather with signature sculptural hardware.", "image": "/images/cat-fashion.jpg"},
  {"id": 45, "title": "Dyson Airwrap i.d. Multi-Styler & Dryer (Ceramic Patina/Topaz)", "brand": "Dyson", "category": "Beauty & Personal Care", "price": 45900, "mrp": 49900, "rating": 4.8, "reviewCount": 14620, "assured": true, "dealTag": "Bestseller", "deliveryText": "Free delivery by Tomorrow", "stock": 13, "seller": "Dyson India Official", "variants": ["Ceramic Patina / Topaz", "Strawberry Bronze / Blush Pink"], "highlights": ["Bluetooth-Enabled Personalized Curling Sequence via MyDyson", "Styles with Coanda Airflow — Zero Extreme Heat Damage", "Includes Conical Barrel, Dryer+Flyaway Smoother & Brushes", "Presentation Case Included with 2-Year Dyson Warranty"], "specs": {"Power": "1300W Digital Motor V9", "Heat Control": "Measures Temp 40x/sec", "Attachments": "6 Precision Attachments", "Warranty": "2 Years Dyson"}, "description": "Intelligent air-styling system that curls, shapes, and smooths hair effortlessly without extreme heat.", "image": "/images/cat-appliance.jpg"},
  {"id": 46, "title": "Dior Sauvage Eau de Parfum 100ml (Refillable Luxury Flacon)", "brand": "Dior", "category": "Beauty & Personal Care", "price": 12450, "mrp": 13900, "rating": 4.9, "reviewCount": 18450, "assured": true, "dealTag": "Iconic Scent", "deliveryText": "Free delivery by Tomorrow", "stock": 26, "seller": "Maison Luxe India", "variants": ["100 ml Eau de Parfum", "60 ml Eau de Parfum"], "highlights": ["Top Notes: Calabrian Bergamot & Sichuan Pepper", "Heart & Base: Star Anise, Nutmeg & Papua New Guinean Vanilla", "Long-Lasting 10+ Hour Magnetic Projection", "100% Authentic Sealed Imported Flacon with Batch Code"], "specs": {"Concentration": "Eau de Parfum", "Volume": "100 ml", "Origin": "Made in France", "Bottle": "Magnetic Cap Refillable"}, "description": "Warm, nocturnal citrus-amber signature fragrance inspired by twilight desert skies.", "image": "/images/cat-fashion.jpg"},
  {"id": 47, "title": "La Roche-Posay Anthelios UVMune 400 Invisible Fluid SPF 50+ (50ml)", "brand": "La Roche-Posay", "category": "Beauty & Personal Care", "price": 2190, "mrp": 2550, "rating": 4.7, "reviewCount": 21340, "assured": true, "dealTag": "Derm #1", "deliveryText": "Free delivery by Tomorrow", "stock": 58, "seller": "DermCare Authorized", "variants": ["50 ml Invisible Fluid", "50 ml Oil Control Gel-Cream"], "highlights": ["Patented Mexoryl 400 Filter Shields Ultra-Long UVA Rays", "Zero White Cast, Ultra-Light Non-Greasy Finish for Indian Humidity", "Sweat, Water & Sand Resistant — Safe for Sensitive Eyes", "Dermatologist Tested & Fragrance-Free Formula"], "specs": {"SPF / PA": "SPF 50+ PA++++", "Skin Type": "All / Sensitive", "Volume": "50 ml", "Origin": "France"}, "description": "Clinical-grade invisible daily sunscreen engineered to block the deepest-penetrating UVA rays with zero shine.", "image": "/images/cat-fashion.jpg"},
  {"id": 48, "title": "Philips Sonicare DiamondClean 9000 Electric Toothbrush (Black)", "brand": "Philips", "category": "Beauty & Personal Care", "price": 14499, "mrp": 18995, "rating": 4.7, "reviewCount": 9120, "assured": true, "dealTag": "24% Off", "deliveryText": "Free delivery by Tomorrow", "stock": 24, "seller": "Philips Personal Health", "variants": ["Obsidian Black", "Rose Gold"], "highlights": ["62,000 Sonic Brush Movements/Min Removes 10x More Plaque", "4 Brushing Modes + 3 Intensities + Smart Pressure Sensor", "USB Charging Travel Case & Glass Induction Charger", "BrushSync Alerts When It's Time to Replace Brush Head"], "specs": {"Battery": "Up to 14 Days", "Modes": "Clean, White+, Gum Health, Deep Clean+", "Waterproof": "IPX7", "Warranty": "2 Years Worldwide"}, "description": "Luxury dental-care ritual combining sonic micro-fluid cleaning with sleek glass-cup induction charging.", "image": "/images/cat-appliance.jpg"},
  {"id": 49, "title": "Herman Miller Aeron Ergonomic Remastered Office Chair (Graphite)", "brand": "Herman Miller", "category": "Home & Furniture", "price": 128900, "mrp": 149000, "rating": 4.9, "reviewCount": 4310, "assured": true, "dealTag": "Studio Icon", "deliveryText": "Free white-glove assembled delivery", "stock": 5, "seller": "Herman Miller India", "variants": ["Size B · Graphite Pellicle", "Size C · Carbon Pellicle"], "highlights": ["8Z Pellicle Breathable Suspension Mesh Eliminates Heat Buildup", "Adjustable PostureFit SL Dual-Pad Sacral & Lumbar Support", "Harmonic 2 Tilt Mechanism for Balanced Full-Day Recline", "12-Year Comprehensive Manufacturer Warranty"], "specs": {"Size": "Size B (Medium, Most Popular)", "Frame": "Die-Cast Aluminum", "Armrests": "Fully Adjustable 3D", "Warranty": "12 Years"}, "description": "The gold standard of ergonomic design—featured in MoMA's permanent collection and engineered for 12-hour creative sessions.", "image": "/images/cat-appliance.jpg"},
  {"id": 50, "title": "SleepyCat Ultima Memory Foam Orthopedic Queen Mattress (8-inch)", "brand": "SleepyCat", "category": "Home & Furniture", "price": 19999, "mrp": 28999, "rating": 4.7, "reviewCount": 16890, "assured": true, "dealTag": "31% Off", "deliveryText": "Free delivery in 2 days · 100-Night Trial", "stock": 22, "seller": "SleepyCat Official", "variants": ["Queen 78×60 · 8-inch", "King 78×72 · 8-inch"], "highlights": ["CoolTEC Fabric Keeps Surface 4°C Cooler All Night", "DeepTouch Pressure-Relieving Gel Memory Foam Layer", "Zero Partner Disturbance & Removable Washable Zip Cover", "10-Year Warranty + 100 Nights Risk-Free Home Trial"], "specs": {"Firmness": "Medium-Firm Orthopedic", "Thickness": "8 inches", "Certification": "CertiPUR-US Certified Foam", "Warranty": "10 Years"}, "description": "Engineered for Indian summers with CoolTEC breathable knit and adaptive orthopedic spinal support.", "image": "/images/cat-appliance.jpg"},
  {"id": 51, "title": "Philips Hue Gradient Signe Floor Lamp (16M Colors, Matter Ready)", "brand": "Philips Hue", "category": "Home & Furniture", "price": 24999, "mrp": 29999, "rating": 4.8, "reviewCount": 3610, "assured": true, "dealTag": "Ambient Luxury", "deliveryText": "Free delivery by Tomorrow", "stock": 11, "seller": "Signify Innovations India", "variants": ["Matte Black · 146cm", "Oak Wood Base · 146cm"], "highlights": ["Blends Multiple Rich Architectural Colors Simultaneously", "Ultra-Slim 146cm Minimalist Aluminum Profile", "Syncs with Music, Movies, Gaming & Sunrise Routines", "Works with Apple HomeKit, Google Home, Alexa & Matter"], "specs": {"Brightness": "2550 Lumens", "Lifespan": "25,000 Hours", "Control": "Bluetooth + Hue Bridge", "Warranty": "2 Years"}, "description": "Architectural wall-washing ambient floor lamp that transforms living spaces with seamless gradient color scenes.", "image": "/images/cat-appliance.jpg"},
  {"id": 52, "title": "Roborock S8 MaxV Ultra AI Robot Vacuum & Auto-Wash Mop Dock", "brand": "Roborock", "category": "Home Appliances", "price": 119990, "mrp": 139990, "rating": 4.8, "reviewCount": 2840, "assured": true, "dealTag": "Hands-Free AI", "deliveryText": "Free delivery in 2 days", "stock": 8, "seller": "Roborock India Official", "variants": ["Obsidian Black · Ultra Dock", "Arctic White · Ultra Dock"], "highlights": ["10,000 Pa HyperForce Suction + FlexiArm Corner Brush", "60°C Hot Water Mop Washing, Auto-Drying & Dust Emptying", "Reactive AI 2.0 Obstacle Recognition (Avoids Cables & Pets)", "VibraRise 3.0 Sonic Mopping with Automatic Carpet Lift"], "specs": {"Suction": "10,000 Pa", "Navigation": "PreciSense LiDAR + RGB AI", "Dock": "8-in-1 RockDock Ultra", "Warranty": "2 Years Onsite"}, "description": "Flagship autonomous floor-care robot that vacuums, scrubs corners, washes its own mop in hot water, and empties itself for weeks.", "image": "/images/cat-appliance.jpg"},
  {"id": 53, "title": "Fujifilm X100VI 40MP APS-C Compact Camera (Silver Classic)", "brand": "Fujifilm", "category": "Gaming & Cameras", "price": 159990, "mrp": 169990, "rating": 4.9, "reviewCount": 4120, "assured": true, "dealTag": "Collector's Icon", "deliveryText": "Free insured delivery in 2 days", "stock": 4, "seller": "Fujifilm India Official", "variants": ["Classic Silver", "All-Black"], "highlights": ["40.2MP X-Trans CMOS 5 HR Sensor + 6-Stop In-Body IBIS", "20 Iconic Fujifilm Film Simulations Including REALA ACE", "Razor-Sharp Fixed 23mm f/2 Lens & Hybrid Optical/EVF", "6.2K 30p 10-Bit Internal Video & Built-In 4-Stop ND Filter"], "specs": {"Sensor": "40.2 MP APS-C", "Stabilization": "5-Axis IBIS (6.0 Stops)", "Lens": "Fujinon 23mm f/2 II", "Weight": "521 g"}, "description": "The world's most sought-after street photography camera—tactile retro dials meet 40MP resolution and film-like color.", "image": "/images/cat-gaming.jpg"},
  {"id": 54, "title": "ASUS ROG Ally X Handheld Gaming PC (24GB RAM, 1TB SSD, 80Wh)", "brand": "ASUS", "category": "Gaming & Cameras", "price": 89990, "mrp": 99990, "rating": 4.8, "reviewCount": 5230, "assured": true, "dealTag": "Portable PC", "deliveryText": "Free delivery by Tomorrow", "stock": 10, "seller": "ASUS Exclusive Store", "variants": ["Obsidian Black · 24GB/1TB"], "highlights": ["AMD Ryzen Z1 Extreme + Upgraded 24GB LPDDR5X-7500 RAM", "Doubled 80Wh Battery for Marathon AAA Portable Sessions", "7\" FHD 120Hz FreeSync Premium 500-Nit Touch Display", "Dual USB-C (USB4) & Full-Size M.2 2280 1TB SSD"], "specs": {"Processor": "AMD Ryzen Z1 Extreme", "RAM / Storage": "24 GB | 1 TB NVMe", "Battery": "80 Wh", "OS": "Windows 11 + Armoury Crate SE"}, "description": "Play your entire Steam, Xbox Game Pass, and Epic library anywhere at smooth 120Hz frame rates.", "image": "/images/cat-gaming.jpg"},
  {"id": 55, "title": "Blue Tokai Attikan Estate Specialty Arabica Coffee Beans (1 kg)", "brand": "Blue Tokai", "category": "Grocery", "price": 1790, "mrp": 2100, "rating": 4.8, "reviewCount": 19230, "assured": true, "dealTag": "Freshly Roasted", "deliveryText": "Free delivery by Tomorrow", "stock": 85, "seller": "Blue Tokai Coffee Roasters", "variants": ["Whole Beans · 1 kg", "Espresso Grind · 500 g", "French Press · 500 g"], "highlights": ["100% Single-Estate Chikmagalur Specialty Arabica", "Tasting Notes: Dark Chocolate, Roasted Almonds & Figs", "Medium-Dark Roast — Ideal for Espresso, Moka Pot & Milk Coffee", "Roasted to Order in Small Batches with One-Way Valve Bag"], "specs": {"Origin": "Biligirirangana Hills, Karnataka", "Roast Level": "Medium Dark", "Net Weight": "1000 g", "Shelf Life": "6 Months"}, "description": "India's most loved single-estate specialty roast with velvety dark chocolate sweetness and zero bitterness.", "image": "/images/cat-appliance.jpg"},
  {"id": 56, "title": "Lindt Excellence 70% & 85% Dark Chocolate Connoisseur Hamper (6 Bars)", "brand": "Lindt", "category": "Grocery", "price": 2499, "mrp": 3150, "rating": 4.8, "reviewCount": 11420, "assured": true, "dealTag": "Swiss Gourmet", "deliveryText": "Cool-pack delivery by Tomorrow", "stock": 62, "seller": "Gourmet World India", "variants": ["Assorted 6×100g Gift Box", "70% Cocoa 6×100g Pack"], "highlights": ["Crafted by Swiss Master Chocolatiers Since 1845", "Includes 70% Dark, 85% Dark, Sea Salt & Intense Orange", "Ethically Sourced Fine-Flavor Cocoa Beans", "Shipped in Insulated Cool-Pack Packaging"], "specs": {"Origin": "Switzerland / France", "Total Weight": "600 g (6 Bars)", "Dietary": "100% Vegetarian", "Packaging": "Luxury Gift Sleeve"}, "description": "Silky, complex Swiss dark chocolate bars crafted for refined tasting and effortless gourmet gifting.", "image": "/images/cat-appliance.jpg"},
  {"id": 57, "title": "Yonex Astrox 99 Pro Carbon Graphite Badminton Racket (Strung)", "brand": "Yonex", "category": "Sports & Fitness", "price": 15490, "mrp": 21990, "rating": 4.8, "reviewCount": 6740, "assured": true, "dealTag": "30% Off · Pro", "deliveryText": "Free delivery by Tomorrow", "stock": 18, "seller": "Sunrise Sports Official", "variants": ["White Tiger · 4U G5", "Cherry Sunburst · 4U G5"], "highlights": ["Made in Japan with Namd High-Modulus Carbon Graphite", "Rotational Generator System for Steep, Devastating Smashes", "Power-Assist Bumper & Extra-Slim Aero Shaft", "Includes Official Yonex Full-Length Protective Bag"], "specs": {"Weight": "4U (83g)", "Balance": "Head Heavy", "Max Tension": "28 lbs", "Origin": "Made in Japan"}, "description": "Tournament-grade Japanese graphite racket engineered for explosive attacking power and crisp shuttle control.", "image": "/images/cat-gaming.jpg"},
  {"id": 58, "title": "Theragun PRO Plus Percussive Massage Gun with Near-Infrared LED", "brand": "Therabody", "category": "Sports & Fitness", "price": 49999, "mrp": 58999, "rating": 4.8, "reviewCount": 2910, "assured": true, "dealTag": "Pro Recovery", "deliveryText": "Free delivery in 2 days", "stock": 9, "seller": "Therabody India Official", "variants": ["Matte Black · Pro Plus"], "highlights": ["16mm Deep-Tissue Percussive Therapy + Near-Infrared LED", "Integrated Heated Attachment, Vibration & Biometric Sensor", "QuietForce Brushless Motor with Built-In LCD Guided Routines", "5 Precision Attachments + Luxury Travel Case"], "specs": {"Amplitude": "16 mm", "Stall Force": "60 lbs", "Battery": "150 Mins USB-C", "Warranty": "2 Years Official"}, "description": "Multi-modal athletic recovery device uniting deep percussive therapy, heat, and infrared light in one sculptural tool.", "image": "/images/cat-gaming.jpg"},
  {"id": 59, "title": "70mai A810 True 4K HDR Dual-Channel Dash Cam (Sony STARVIS 2)", "brand": "70mai", "category": "Automotive", "price": 18999, "mrp": 24999, "rating": 4.7, "reviewCount": 8940, "assured": true, "dealTag": "24% Off · 4K", "deliveryText": "Free delivery by Tomorrow", "stock": 29, "seller": "NexDigitron Authorized", "variants": ["Front 4K + Rear 1080p HDR", "Front 4K + Hardwire Kit"], "highlights": ["Sony STARVIS 2 IMX678 Sensor for Razor-Sharp Night License Plates", "True 4K 60fps Front + 1080p HDR Rear Dual Recording", "Built-In GPS, ADAS Lane/Collision Alerts & 24H Parking Mode", "5GHz Wi-Fi Fast App Download + Supercapacitor Heat Resistance"], "specs": {"Sensor": "Sony IMX678 STARVIS 2", "Resolution": "3840×2160 4K HDR", "Storage": "Up to 256GB microSD", "Warranty": "1 Year Replacement"}, "description": "Cinema-grade dual-channel car dash cam engineered for crisp night visibility and scorching Indian highway temperatures.", "image": "/images/cat-gaming.jpg"},
  {"id": 60, "title": "Michelin Digital Programmable Tyre Inflator + Power Bank (150 PSI)", "brand": "Michelin", "category": "Automotive", "price": 4899, "mrp": 6499, "rating": 4.6, "reviewCount": 14320, "assured": true, "dealTag": "Road Essential", "deliveryText": "Free delivery by Tomorrow", "stock": 47, "seller": "Michelin Auto Official", "variants": ["Cordless Rechargeable · 150 PSI", "12V Wired Heavy Duty"], "highlights": ["Auto-Stop Digital Pressure Preset (PSI / BAR / kPa)", "Inflates a Car Tyre from 0 to 35 PSI in Under 3.5 Minutes", "Built-In Ultra-Bright LED Emergency Torch & USB Power Bank", "Compact Trunk-Friendly Body with Brass Screw-On Valve"], "specs": {"Max Pressure": "150 PSI", "Accuracy": "±1 PSI Digital Gauge", "Power": "USB-C Rechargeable", "Warranty": "2 Years Michelin"}, "description": "Precision portable tyre inflator with auto-shutoff digital gauge and built-in emergency light for worry-free road trips.", "image": "/images/cat-gaming.jpg"}
];

const INITIAL_REVIEWS = [
  { product_id: 1, user_name: "Aarav Sharma", rating: 5, title: "Absolute flagship perfection", comment: "Desert Titanium looks stunning in person. Battery easily lasts a full heavy workday and the 5x telephoto camera is crisp." },
  { product_id: 1, user_name: "Priya Nair", rating: 5, title: "Super fast delivery & genuine unit", comment: "Arrived next morning in Mumbai with open-box verification. Seamless upgrade from iPhone 13." },
  { product_id: 6, user_name: "Rohan Deshmukh", rating: 5, title: "Best developer laptop in this price", comment: "M4 with 16GB unified memory handles Docker, VS Code, and 40 Chrome tabs effortlessly without even getting warm." },
  { product_id: 11, user_name: "Sneha Kulkarni", rating: 5, title: "Unmatched noise cancellation", comment: "Blocks out Mumbai local train and flight cabin noise completely. Worth every rupee during the sale!" },
  { product_id: 24, user_name: "Kabir Mehta", rating: 5, title: "Compact beast, whisper quiet", comment: "1TB storage out of the box is a huge relief. Spider-Man 2 looks unreal at 4K 60fps." }
];

module.exports = { CATALOG_PRODUCTS, INITIAL_REVIEWS };
