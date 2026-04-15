const bcrypt = require('bcryptjs');

async function testSimplePassword() {
  const username = 'kurkure';
  const password = 'kurkure123'; // Simple password without special characters
  
  try {
    const hash = await bcrypt.hash(password, 12);
    const isValid = await bcrypt.compare(password, hash);
    
    console.log('🔐 Simple Password Test');
    console.log('======================');
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    console.log(`Hash: ${hash}`);
    console.log(`Verification: ${isValid ? '✅ VALID' : '❌ INVALID'}`);
    console.log('\n📋 Try this in Vercel:');
    console.log(`ADMIN_USERNAME=${username}`);
    console.log(`ADMIN_PASSWORD_HASH=${hash}`);
    console.log('ADMIN_EMAIL=admin@innohack.com');
    
  } catch (error) {
    console.error('Error:', error);
  }
}

testSimplePassword();
