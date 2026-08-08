const express = require('express');
const router = express.Router();
const Menu = require('../models/menu');

// Add Menu Item API
router.post('/add', async (req, res) => {
    try {
        const { restaurantId, itemName, category, price } = req.body;

        const newItem = new Menu({
            restaurantId,
            itemName,
            category,
            price
        });

        await newItem.save();
        res.status(201).json({ success: true, message: "Menu item added successfully!", newItem });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get Menu by Restaurant ID API
router.get('/:restaurantId', async (req, res) => {
    try {
        const menu = await Menu.find({ restaurantId: req.params.restaurantId });
        res.status(200).json({ success: true, menu });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Toggle Out-of-Stock Status API
router.put('/stock/:itemId', async (req, res) => {
    try {
        const item = await Menu.findById(req.params.itemId);
        if (!item) {
            return res.status(404).json({ success: false, message: "Item not found!" });
        }

        item.isAvailable = !item.isAvailable;
        await item.save();

        res.status(200).json({ success: true, message: "Stock status updated!", item });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;