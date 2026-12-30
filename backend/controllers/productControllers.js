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

// GET ALL PRODUCTS WITH FILTER, SEARCH AND SORT
exports.getProducts = async (req, res) => {
    try {
        const {
            search,
            category,
            brand,
            size,
            minPrice,
            maxPrice,
            sort
        } = req.query;

        // Build filter object
        const filter = {};

        // Search by product name or brand
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { brand: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by category
        if (category) {
            filter.category = {
                $regex: `^${category}$`,
                $options: 'i'
            };
        }

        // Filter by brand
        if (brand) {
            filter.brand = {
                $regex: `^${brand}$`,
                $options: 'i'
            };
        }

        // Filter by shoe size
        if (size) {
            const shoeSize = Number(size);

            if (!Number.isFinite(shoeSize)) {
                return res.status(400).json({
                    message: 'Invalid shoe size'
                });
            }

            filter.size = shoeSize;
        }

        // Filter by minimum and maximum price
        filter.price = {};

        if (minPrice !== undefined) {
            filter.price.$gte = Number(minPrice);
        }

        if (maxPrice !== undefined) {
            filter.price.$lte = Number(maxPrice);
        }

        if (
            (minPrice !== undefined && !Number.isFinite(Number(minPrice))) ||
            (maxPrice !== undefined && !Number.isFinite(Number(maxPrice)))
        ) {
            return res.status(400).json({
                message: 'Invalid price range'
            });
        }

        if (
            minPrice !== undefined &&
            maxPrice !== undefined &&
            Number(minPrice) > Number(maxPrice)
        ) {
            return res.status(400).json({
                message: 'Minimum price cannot exceed maximum price'
            });
        }

        // Remove empty price filter
        if (Object.keys(filter.price).length === 0) {
            delete filter.price;
        }

        // Sorting
        let sortOption = { createdAt: -1 };

        if (sort === 'price-low') {
            sortOption = { price: 1 };
        } else if (sort === 'price-high') {
            sortOption = { price: -1 };
        } else if (sort === 'newest') {
            sortOption = { createdAt: -1 };
        }

        // Get filtered products
        const products = await Product.find(filter)
            .populate('createdBy', 'name email')
            .sort(sortOption);

        res.status(200).json({
            success: true,
            totalProducts: products.length,
            products
        });

    } catch (error) {
        console.error('Get Products Error:', error);

        res.status(500).json({
            success: false,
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
