const express = require('express');
const router = express.Router();

// Controllers
const {
    addProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productControllers');

// Middleware
const protect = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');
const upload = require('../middleware/upload');
const validate = require('../middleware/validate');

// Validation
const {
    productSchema,
    updateProductSchema
} = require('../validations/productValidation');

// GET all products
router.get('/', getProducts);

// GET single product by ID
router.get('/:id', getProduct);

// ADD product with multiple images (maximum 5)
router.post(
    '/add',
    protect,
    adminOnly,
    upload.array('images', 5),
    validate(productSchema),
    addProduct
);

// UPDATE product with multiple images
router.put(
    '/:id',
    protect,
    adminOnly,
    upload.array('images', 5),
    validate(updateProductSchema),
    updateProduct
);

// DELETE product
router.delete(
    '/:id',
    protect,
    adminOnly,
    deleteProduct
);

module.exports = router;
