// utils/createFirstAdmin.js - CORRECTED VERSION
const User = require('../models/User');

const createFirstAdmin = async () => {
  try {
    // Check if THIS SPECIFIC admin already exists
    const adminExists = await User.findOne({ 
      email: 'info@athletewears.com',
    });
    
    if (adminExists) {
      console.log('✅ Admin already exists! No need to create again.');
      console.log(`Email: ${adminExists.email}`);
      console.log(`Username: ${adminExists.username}`);
      return;
    }

    // Only create if doesn't exist
    const admin = await User.create({
      name: 'AthleteWears',  // REMOVED SPACE after name
      email: 'info@athletewears.com',
      username: 'Athletewears',
      password: 'Athlete@$2580',
      role: 'admin',
      phone: '+919843573121'
    });

    console.log('✅ First admin user created successfully!');
    console.log('📧 Email: info@athletewears.com');
    console.log('🔑 Password: Athlete@$2580');
    console.log('👤 Username: Athletewears');

  } catch (error) {
    console.error('❌ Error:', error.message);  // FIXED: console (not onsole)
  }
};

module.exports = createFirstAdmin;