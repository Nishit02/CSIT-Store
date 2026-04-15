const bcrypt = require('bcryptjs');

// Test the original credentials from deployment instructions
const originalHash = '$2b$12$ek91m4QbEddg9EVHMlfzLOE919630seMB9lhDH.jeuHoP.LJJT8jm';

async function testOriginalCredentials() {
  console.log('🔍 Testing Original Credentials');
  console.log('================================');
  
  const testCases = [
    { username: 'admin', password: 'admin123' },
    { username: 'kurkure', password: 'Kurkure@69!' },
    { username: 'kurkure', password: 'kurkure123' }
  ];
  
  for (const test of testCases) {
    console.log(`\nTesting: ${test.username} / ${test.password}`);
    
    try {
      // Test with original hash
      const isValidOriginal = await bcrypt.compare(test.password, originalHash);
      console.log(`  Original hash (admin123): ${isValidOriginal ? '✅ VALID' : '❌ INVALID'}`);
      
      // Generate new hash for comparison
      const newHash = await bcrypt.hash(test.password, 12);
      const isValidNew = await bcrypt.compare(test.password, newHash);
      console.log(`  New hash: ${isValidNew ? '✅ VALID' : '❌ INVALID'}`);
      console.log(`  New hash: ${newHash}`);
      
    } catch (error) {
      console.error(`  Error: ${error.message}`);
    }
  }
  
  console.log('\n================================');
  console.log('📋 For Vercel, use these exact values:');
  console.log('ADMIN_USERNAME=admin');
  console.log('ADMIN_PASSWORD_HASH=$2b$12$ek91m4QbEddg9EVHMlfzLOE919630seMB9lhDH.jeuHoP.LJJT8jm');
  console.log('ADMIN_EMAIL=admin@innohack.com');
}

testOriginalCredentials();