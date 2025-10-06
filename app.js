require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');

const app = express();
app.use(express.json());

connectDB();

app.use('/users', userRoutes);
app.use('/vehicles', vehicleRoutes);

app.get('/', (req, res) => res.send('Travel Management API'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
