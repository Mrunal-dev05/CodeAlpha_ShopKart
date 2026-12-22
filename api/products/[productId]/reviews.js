'use strict';
const handler = require('../../../lib/shopkart-api');
module.exports = (req, res) => {
  const id = req.query && req.query.productId;
  if (!id) { res.statusCode = 400; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ error: 'Product ID is required.' })); return; }
  const query = (req.url || '').includes('?') ? req.url.substring(req.url.indexOf('?')) : '';
  req.url = '/api/products/' + encodeURIComponent(String(id)) + '/reviews' + query;
  return handler(req, res);
};
