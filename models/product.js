const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,'Product name is required'],
        trim: true,
        unique:[true,'Product name must be unique'],
        minlength: [3, 'Product name must be at least 3 characters long'],
        maxlength: [100, 'Product name must be less than 100 characters']
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true,
        minlength: [3, 'Category must be at least 3 characters long'],
        maxlength: [50, 'Category must be less than 50 characters']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative'],
    },
    quantity:{
        type: Number,
        required:[true, 'Product quantity is required']
    },
    reference: {
        type: String,
        required: [true, 'Reference is required'],
        unique: true,
        trim: true
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;