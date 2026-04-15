const bcrypt = require('bcryptjs');

async function generateHash() {
  const password = 'Kurkure@69!';
  const saltRounds = 12;
  
  try {
    const hash = await bcrypt.hash(password, saltRounds);
    console.log('🔐 Password Hash Generated Successfully!');
    console.log('=====================================');
    console.log('Username: kurkure');
    console.log('Password: Kurkure@69!');
    console.log('Hash:', hash);
    console.log('=====================================');
    console.log('\n📋 Copy this hash to your Vercel environment variables:');
    console.log(`ADMIN_USERNAME=kurkure`);
    console.log(`ADMIN_PASSWORD_HASH=${hash}`);
    console.log(`ADMIN_EMAIL=admin@innohack.com`);
  } catch (error) {
    console.error('Error generating hash:', error);
  }
}

generateHash();
