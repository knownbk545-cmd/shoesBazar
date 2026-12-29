const { z } = require('zod');

const productSchema = z.object({
    name: z.string().min(1, 'Product name is required'),
    brand: z.string().min(1, 'Brand is required'),
    category: z.string().min(1, 'Category is required'),

    price: z.number().positive('Price must be positive'),

    size: z.array(
        z.number().int().min(20).max(50)
    ),

    description: z.string().optional().default(''),
});

const updateProductSchema = productSchema.partial();

module.exports = {
    productSchema,
    updateProductSchema
};
