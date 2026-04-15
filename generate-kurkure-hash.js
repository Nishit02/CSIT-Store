const bcrypt = require('bcryptjs');

async function generateKurkureHash() {
  const username = 'kurkure';
  const password = 'Kurkure@69!';
  
  try {
    const hash = await bcrypt.hash(password, 12);
    
    // Test the hash to make sure it works
    const isValid = await bcrypt.compare(password, hash);
    
    console.log('🔐 Kurkure Credentials Generated Successfully!');
    console.log('===============================================');
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    console.log(`Hash: ${hash}`);
    console.log(`Verification: ${isValid ? '✅ VALID' : '❌ INVALID'}`);
    console.log('===============================================');
    console.log('\n📋 Copy these EXACT values to Vercel Environment Variables:');
    console.log('===============================================');
    console.log(`ADMIN_USERNAME=${username}`);
    console.log(`ADMIN_PASSWORD_HASH=${hash}`);
    console.log('ADMIN_EMAIL=admin@innohack.com');
    console.log('===============================================');
    
  } catch (error) {
    console.error('Error generating hash:', error);
  }
}

generateKurkureHash();
