'use strict';
const handler = require('../../lib/shopkart-api');
module.exports = (req, res) => {
  const query = (req.url || '').includes('?') ? req.url.substring(req.url.indexOf('?')) : '';
  req.url = '/api/auth/register' + query;
  return handler(req, res);
};
