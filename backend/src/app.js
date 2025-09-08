//Created a Server 
const express = require('express');
const cors = require('cors')
const cookeiParser = require('cookie-parser')
const authRoutes = require('./routes/auth.route')
const foodRoutes = require('./routes/food.route')
const foodPartnerRoutes = require('./routes/food-partner.routes')

const app = express();

app.use(cors({
    origin : 'https://zomato-stackup-backend.onrender.com',
    credentials : true
}))

app.use(express.json());
app.use(cookeiParser());

app.get('/', (req , res) => {
    res.status(200).json({"message" : "Default Route"});
})

app.use('/api/auth', authRoutes);

app.use('/api/food', foodRoutes);
app.use('/api/food-partner', foodPartnerRoutes);

module.exports = app;