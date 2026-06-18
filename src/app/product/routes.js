const express = require('express');
const productController = require('./controllers/product.controller');

const router = express.Router();

router.post('/', productController.store);

router.get('/', productController.index);

module.exports = router;
