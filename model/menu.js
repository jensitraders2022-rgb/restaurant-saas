const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    restaurantId: { type: mongoose.Schema.Types.ObjectId, required: true },
    itemName: { type: String, required: true },
    category: { type: String, required: true }, // e.g., Starters, Main Course
    price: { type: Number, required: true },
    isAvailable: { type: Boolean, default: true } // Out of stock control
});

module.exports = mongoose.model('Menu', menuSchema);