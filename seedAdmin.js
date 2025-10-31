require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI);
    const adminExists = await User.findOne({ username: 'adminUser' });
    if (adminExists) {
      console.log('Admin user already exists');
      process.exit(0);
    }
    const adminUser = new User({
      username: 'adminUser',
      password: 'admin123', // this will be hashed automatically by the model
      role: 'Admin',
    });
    await adminUser.save();
    console.log('Admin user created successfully');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

createAdmin();
