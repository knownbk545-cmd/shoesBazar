const Product = require('../models/Product');

// ADD PRODUCT
exports.addProduct = async (req, res) => {
    try {
        const price = Number(req.body.price);

        let size = req.body.size;

        if (typeof size === 'string') {
            size = JSON.parse(size);
        }

        if (!Number.isFinite(price)) {
            return res.status(400).json({
                message: 'Please provide a valid price'
            });
        }

        if (!Array.isArray(size)) {
            return res.status(400).json({
                message: 'Size must be an array'
            });
        }

        // Multiple uploaded images
        const images = (req.files || []).map(file => file.path);

        if (images.length === 0) {
            return res.status(400).json({
                message: 'Please upload at least one image'
            });
        }

        const product = await Product.create({
            name: req.body.name,
            brand: req.body.brand,
            price,
            category: req.body.category,
            size: size.map(Number),
            description: req.body.description,
            images,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: 'Product added successfully',
            product
        });

    } catch (error) {
        console.error('Add Product Error:', error);

        res.status(400).json({
            message: error.message
        });
    }
};


// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find()
            .populate('createdBy', 'name email');

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE PRODUCT
exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate('createdBy', 'name email');

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
    try {
        const updateData = { ...req.body };

        // Convert price
        if (updateData.price !== undefined) {
            updateData.price = Number(updateData.price);

            if (!Number.isFinite(updateData.price)) {
                return res.status(400).json({
                    message: 'Invalid price'
                });
            }
        }

        // Convert size
        if (typeof updateData.size === 'string') {
            updateData.size = JSON.parse(updateData.size);
        }

        if (updateData.size !== undefined) {
            if (!Array.isArray(updateData.size)) {
                return res.status(400).json({
                    message: 'Size must be an array'
                });
            }

            updateData.size = updateData.size.map(Number);
        }

        // Replace existing images if new images are uploaded
        if (req.files && req.files.length > 0) {
            updateData.images = req.files.map(file => file.path);
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate('createdBy', 'name email');

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product updated successfully',
            product
        });

    } catch (error) {
        console.error('Update Product Error:', error);

        res.status(400).json({
            message: error.message
        });
    }
};


// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
