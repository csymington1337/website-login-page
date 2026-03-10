const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/loginDB')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Import routes (will create these later)
const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});