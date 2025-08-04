const axios = require('axios');

// Configuration
const BASE_URL = 'http://localhost:5000';
const API_ENDPOINT = `${BASE_URL}/api/users/signup`;

// Test user data
const testUser = {
  name: 'Test User',
  emailOrPhone: 'test.user@example.com',
  password: 'TestPassword123!',
  securityQuestion: 'What is your favorite color?',
  securityAnswer: 'Blue',
  role: 'resident'
};

// Test the signup API
const testSignup = async () => {
  console.log('🧪 Testing Signup API...');
  console.log(`📍 Endpoint: ${API_ENDPOINT}`);
  console.log('📝 Test Data:', JSON.stringify(testUser, null, 2));
  console.log('-'.repeat(50));

  try {
    // Check if server is running
    try {
      await axios.get(BASE_URL, { timeout: 5000 });
      console.log('✅ Server is running');
    } catch (error) {
      console.error('❌ Server is not running. Please start the server first:');
      console.error('   npm run dev');
      return;
    }

    // Make signup request
    console.log('📤 Sending signup request...');
    const response = await axios.post(API_ENDPOINT, testUser, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });

    console.log('✅ Signup successful!');
    console.log('📊 Response Status:', response.status);
    console.log('📄 Response Data:', JSON.stringify(response.data, null, 2));

    // Validate response
    const { data } = response;
    if (data.success && data.data && data.data.user && data.data.token) {
      console.log('\n✅ Response validation passed!');
      console.log(`👤 User ID: ${data.data.user._id}`);
      console.log(`🔑 Token: ${data.data.token.substring(0, 20)}...`);
      console.log(`👤 Role: ${data.data.user.role}`);
      console.log(`📧 Email: ${data.data.user.emailOrPhone}`);
    } else {
      console.log('❌ Response validation failed!');
    }

  } catch (error) {
    console.error('❌ Signup failed!');
    
    if (error.response) {
      console.error('📊 Status:', error.response.status);
      console.error('📄 Error Data:', JSON.stringify(error.response.data, null, 2));
    } else if (error.request) {
      console.error('🌐 Network Error:', error.message);
    } else {
      console.error('💥 Error:', error.message);
    }
  }
};

// Run the test
testSignup(); 