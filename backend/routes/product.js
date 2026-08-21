const express = require('express');
const {
    getProducts,
    getSingleProduct,
    createProduct
} = require('../controllers/productController');
const router = express.Router();

router.route('/products').get(getProducts).post(createProduct);
router.route('/product/:id').get(getSingleProduct);

module.exports = router;