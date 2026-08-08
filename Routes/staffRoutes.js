const express = require('express');
const router = express.Router();
const Staff = require('../models/staff');

// Add Staff Member API
router.post('/add', async (req, res) => {
    try {
        const { restaurantId, staffName, role, phone, monthlySalary } = req.body;

        const newStaff = new Staff({
            restaurantId,
            staffName,
            role,
            phone,
            monthlySalary
        });

        await newStaff.save();
        res.status(201).json({ success: true, message: "Staff member added successfully!", newStaff });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Mark Attendance API
router.post('/attendance', async (req, res) => {
    try {
        const { staffId, date, status } = req.body; // status: 'Present', 'Absent', 'Half-Day'

        const staff = await Staff.findById(staffId);
        if (!staff) {
            return res.status(404).json({ success: false, message: "Staff not found!" });
        }

        staff.attendance.push({ date, status });
        await staff.save();

        res.status(200).json({ success: true, message: "Attendance marked successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get Staff List API
router.get('/:restaurantId', async (req, res) => {
    try {
        const staffList = await Staff.find({ restaurantId: req.params.restaurantId });
        res.status(200).json({ success: true, staffList });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;