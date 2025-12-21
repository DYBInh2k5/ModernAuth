const http = require('http');

function checkHealth() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/',
    method: 'GET',
    timeout: 5000
  };

  const req = http.request(options, (res) => {
    console.log(`✅ Server is running at http://localhost:3000`);
    console.log(`📊 Status Code: ${res.statusCode}`);
    console.log(`🎯 Ready for testing!`);
    
    if (res.statusCode === 200) {
      console.log('\n🚀 Test these features:');
      console.log('   • Homepage: http://localhost:3000');
      console.log('   • Register: http://localhost:3000/register');
      console.log('   • Login: http://localhost:3000/login');
      console.log('   • Magic Link: http://localhost:3000/magic-link');
      console.log('   • Forgot Password: http://localhost:3000/forgot-password');
      console.log('\n📖 See TESTING.md for detailed test cases');
    }
  });

  req.on('error', (err) => {
    console.log('❌ Server is not running or not accessible');
    console.log('💡 Make sure to run: npm run dev');
    console.log(`🔍 Error: ${err.message}`);
  });

  req.on('timeout', () => {
    console.log('⏰ Request timeout - server might be starting up');
    req.destroy();
  });

  req.end();
}

checkHealth();