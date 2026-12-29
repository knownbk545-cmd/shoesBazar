
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    brand: String,
    price: {
        type: Number,
        required: true
    },
    category: String,
    size: [Number],
    images: {
        type: [String],
        required: true
    },
    description: String,

    // USER WHO CREATED THIS PRODUCT
    createdBy: {
        type: require('mongoose').Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
