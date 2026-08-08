const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Real-time Socket.io setup for lightning-fast order updates
const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] }
});

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurant_saas', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected Successfully!"))
  .catch(err => console.log("DB Connection Error: ", err));

// Pass 'io' instance to routes if needed
app.set('socketio', io);

// Import Routes Files
const authRoutes = require('./routes/authRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const staffRoutes = require('./routes/staffRoutes');

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/staff', staffRoutes);

// Test Route
app.get('/', (req, res) => {
    res.json({ status: "success", message: "Restaurant SaaS Backend is running fully integrated!" });
});

// Socket connection handler for real-time live ordering
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('placeOrder', (orderData) => {
        console.log('New Order Received:', orderData);
        // Instant broadcast to kitchen/owner dashboard
        io.emit('newOrderAlert', orderData);
    });

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running smoothly on port ${PORT}`);
});