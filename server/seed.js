const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log('MongoDB connected');

    // Create demo admin user
    const adminUser = {
      name: 'Admin',
      email: 'admin@mmhealthcare.com',
      password: 'admin123',
      isAdmin: true,
    };

    try {
      const existingAdmin = await User.findOne({ email: adminUser.email });
      if (existingAdmin) {
        console.log('Admin user already exists');
      } else {
        await User.create(adminUser);
        console.log('Demo admin user created successfully');
        console.log('Email: admin@mmhealthcare.com');
        console.log('Password: admin123');
      }
    } catch (err) {
      console.error('Error creating admin user:', err.message);
    }

    process.exit(0);
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
