const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testSecurityQuestionFlow() {
  try {
    console.log('🧪 Testing Security Question Flow...\n');

    // Test 1: Register a new user
    console.log('1. Registering a new user...');
    const userData = {
      name: 'Test User',
      emailOrPhone: 'test@example.com',
      password: 'TestPass123',
      securityQuestion: 'What was the name of your first pet?',
      securityAnswer: 'Fluffy'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/users/signup`, userData);
    console.log('✅ User registered successfully:', registerResponse.data.message);

    // Test 2: Check email and get security question
    console.log('\n2. Checking email and getting security question...');
    const checkEmailResponse = await axios.post(`${API_BASE_URL}/users/check-email`, {
      email: 'test@example.com'
    });
    console.log('✅ Email found, security question:', checkEmailResponse.data.data.securityQuestion);

    // Test 3: Verify security answer
    console.log('\n3. Verifying security answer...');
    const verifyResponse = await axios.post(`${API_BASE_URL}/users/verify-security-answer`, {
      email: 'test@example.com',
      answer: 'Fluffy'
    });
    console.log('✅ Security answer verified, reset token generated');

    const resetToken = verifyResponse.data.data.resetToken;

    // Test 4: Reset password
    console.log('\n4. Resetting password...');
    const resetResponse = await axios.post(`${API_BASE_URL}/users/reset-password`, {
      email: 'test@example.com',
      newPassword: 'NewTestPass123',
      resetToken: resetToken
    });
    console.log('✅ Password reset successfully:', resetResponse.data.message);

    // Test 5: Login with new password
    console.log('\n5. Testing login with new password...');
    const loginResponse = await axios.post(`${API_BASE_URL}/users/login`, {
      emailOrPhone: 'test@example.com',
      password: 'NewTestPass123'
    });
    console.log('✅ Login successful with new password');

    console.log('\n🎉 All tests passed! Security question flow is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run the test
testSecurityQuestionFlow(); 