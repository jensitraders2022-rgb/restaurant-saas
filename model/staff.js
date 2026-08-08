const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
    restaurantId: { type: mongoose.Schema.Types.ObjectId, required: true },
    staffName: { type: String, required: true },
    role: { type: String, required: true }, // e.g., Waiter, Chef, Receptionist
    phone: { type: String, required: true },
    monthlySalary: { type: Number, required: true },
    advanceTaken: { type: Number, default: 0 },
    attendance: [
        {
            date: { type: String }, // Format: YYYY-MM-DD
            status: { type: String, enum: ['Present', 'Absent', 'Half-Day'] }
        }
    ]
});

module.exports = mongoose.model('Staff', staffSchema);