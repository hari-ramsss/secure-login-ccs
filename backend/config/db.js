const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Only create test user after successful connection
    const User = require('../models/user');
    await createTestUser(User);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const createTestUser = async (User) => {
  try {
    const existingUser = await User.findOne({ username: 'testuser' });
    if (!existingUser) {
      const user = new User({
        fullName: 'Test User',
        username: 'testuser',
        password: 'password123',
        mobile: '+1234567890'
      });
      await user.save();
      console.log('Test user created:', user.username);
    } else {
      console.log('Test user already exists:', existingUser.username);
    }
  } catch (error) {
    console.error('Error creating test user:', error.message);
  }
};

module.exports = connectDB;