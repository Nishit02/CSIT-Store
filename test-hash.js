const bcrypt = require('bcryptjs');

async function testHashes() {
  const passwords = [
    'Kurkure@69!',
    'kurkure123',
    'Kurkure123',
    'admin123'
  ];
  
  console.log('🔐 Testing Password Hash Generation');
  console.log('=====================================');
  
  for (const password of passwords) {
    try {
      const hash = await bcrypt.hash(password, 12);
      console.log(`\nPassword: ${password}`);
      console.log(`Hash: ${hash}`);
      
      // Test verification
      const isValid = await bcrypt.compare(password, hash);
      console.log(`Verification: ${isValid ? '✅ PASS' : '❌ FAIL'}`);
    } catch (error) {
      console.error(`Error with password "${password}":`, error.message);
    }
  }
  
  console.log('\n=====================================');
  console.log('📋 Recommended for Vercel:');
  console.log('ADMIN_USERNAME=kurkure');
  console.log('ADMIN_PASSWORD_HASH=$2b$12$wykMAPQEtMIyktEHL2MMjez4B5sINf81aIU9nvWi1tzK4mU8Z/epu');
}

testHashes();
