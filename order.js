const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    restaurantId: { type: mongoose.Schema.Types.ObjectId, required: true },
    tableNumber: { type: Number, required: true },
    customerPhone: { type: String },
    items: [
        {
            itemName: String,
            price: Number,
            quantity: Number
        }
    ],
    totalAmount: { type: Number, required: true },
    discountApplied: { type: Number, default: 0 },
    finalBill: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Completed', 'Paid'], default: 'Pending' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);