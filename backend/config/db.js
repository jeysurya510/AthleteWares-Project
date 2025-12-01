const mongoose = require('mongoose');

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/athletewares');
    console.log('MongoDB Connected Successfully!!!');
  } catch (err) {
    console.log('MongoDB Not Connected:', err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
