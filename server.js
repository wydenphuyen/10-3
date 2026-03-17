require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const roleRoutes = require('./routes/roleRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json()); 

connectDB();

app.get('/', (req, res) => {
    res.send('Server đang chạy rất tốt!');
});

app.use('/roles', roleRoutes);
app.use('/users', userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại cổng ${PORT}`);
});