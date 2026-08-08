const express = require('express');
const router = express.Router();
const Restaurant = require('../models/restaurant');

// Register Restaurant API
router.post('/register', async (req, res) => {
    try {
        const { restaurantName, ownerName, email, password, phone } = req.body;
        
        const existingRestaurant = await Restaurant.findOne({ email });
        if (existingRestaurant) {
            return res.status(400).json({ success: false, message: "Email already registered!" });
        }

        const newRestaurant = new Restaurant({
            restaurantName,
            ownerName,
            email,
            password,
            phone
        });

        await newRestaurant.save();
        res.status(201).json({ success: true, message: "Restaurant registered successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Login Restaurant API
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const restaurant = await Restaurant.findOne({ email, password });

        if (!restaurant) {
            return res.status(400).json({ success: false, message: "Invalid email or password!" });
        }

        res.status(200).json({ 
            success: true, 
            message: "Login successful!", 
            restaurantId: restaurant._id,
            restaurantName: restaurant.restaurantName 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;