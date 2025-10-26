const mongoose = require('mongoose');
const dotenv = require('dotenv');
const config = dotenv.config({ quiet: true }).parsed;

const connectDB = () => {
  mongoose.connect(config.DBURI)
    .then(() => {
      console.log('MongoDB connected successfully');
    })
    .catch((error) => {
      console.error('MongoDB connection error:', error);
      process.exit(1);
    });
};
module.exports = connectDB;
