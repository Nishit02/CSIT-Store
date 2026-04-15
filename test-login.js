const bcrypt = require('bcryptjs');

async function testLogin() {
  const username = 'kurkure';
  const password = 'kurkure123';
  const hash = '$2b$12$.mac3KIYggpzxHKlAW09DeYgEyK.ZFWkDjvlXNoJW4Dft5vdg8BNW';
  
  console.log('🔍 Testing Login Credentials');
  console.log('============================');
  console.log(`Username: ${username}`);
  console.log(`Password: ${password}`);
  console.log(`Hash: ${hash}`);
  
  try {
    const isValid = await bcrypt.compare(password, hash);
    console.log(`Password verification: ${isValid ? '✅ VALID' : '❌ INVALID'}`);
    
    if (isValid) {
      console.log('\n✅ Credentials should work!');
      console.log('If login still fails, check:');
      console.log('1. Vercel function logs for debug info');
      console.log('2. Rate limiting (account might be locked)');
      console.log('3. Environment variables in Vercel');
    } else {
      console.log('\n❌ Password hash mismatch - this is the problem!');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testLogin();
