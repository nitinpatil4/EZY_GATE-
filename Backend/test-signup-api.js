const axios = require('axios');

// Configuration
const BASE_URL = 'http://localhost:5000';
const API_ENDPOINT = `${BASE_URL}/api/users/signup`;

// Test data
const testUsers = {
  validResident: {
    name: 'John Doe',
    emailOrPhone: 'john.doe@example.com',
    password: 'SecurePassword123!',
    securityQuestion: 'What is your mother\'s maiden name?',
    securityAnswer: 'Smith',
    role: 'resident'
  },
  validManager: {
    name: 'Jane Manager',
    emailOrPhone: 'jane.manager@example.com',
    password: 'ManagerPass456!',
    securityQuestion: 'What was your first pet\'s name?',
    securityAnswer: 'Buddy',
    role: 'manager'
  },
  validGuard: {
    name: 'Mike Guard',
    emailOrPhone: 'mike.guard@example.com',
    password: 'GuardPass789!',
    securityQuestion: 'What city were you born in?',
    securityAnswer: 'New York',
    role: 'guard'
  },
  validAdmin: {
    name: 'Admin User',
    emailOrPhone: 'admin@example.com',
    password: 'AdminPass123!',
    securityQuestion: 'What is your favorite color?',
    securityAnswer: 'Blue',
    role: 'admin'
  },
  phoneUser: {
    name: 'Phone User',
    emailOrPhone: '+1234567890',
    password: 'PhonePass123!',
    securityQuestion: 'What is your favorite food?',
    securityAnswer: 'Pizza',
    role: 'resident'
  }
};

// Test results storage
const testResults = {
  passed: 0,
  failed: 0,
  errors: []
};

// Helper function to log test results
const logTestResult = (testName, passed, error = null) => {
  if (passed) {
    console.log(`✅ ${testName} - PASSED`);
    testResults.passed++;
  } else {
    console.log(`❌ ${testName} - FAILED`);
    testResults.failed++;
    if (error) {
      testResults.errors.push({ testName, error: error.message || error });
    }
  }
};

// Helper function to make API calls
const makeSignupRequest = async (userData) => {
  try {
    const response = await axios.post(API_ENDPOINT, userData, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });
    return { success: true, data: response.data, status: response.status };
  } catch (error) {
    return { 
      success: false, 
      data: error.response?.data, 
      status: error.response?.status,
      error: error.message 
    };
  }
};

// Test functions
const testValidSignup = async (userData, role) => {
  console.log(`\n🧪 Testing valid signup for ${role}...`);
  
  const result = await makeSignupRequest(userData);
  
  if (result.success && result.status === 201) {
    const { data } = result;
    
    // Validate response structure
    const isValidResponse = 
      data.success === true &&
      data.message === 'User registered successfully' &&
      data.data &&
      data.data.user &&
      data.data.token &&
      data.data.user.name === userData.name &&
      data.data.user.emailOrPhone === userData.emailOrPhone &&
      data.data.user.role === userData.role &&
      !data.data.user.password &&
      !data.data.user.securityAnswer;
    
    logTestResult(`Valid ${role} signup`, isValidResponse);
    
    if (isValidResponse) {
      console.log(`   User ID: ${data.data.user._id}`);
      console.log(`   Token: ${data.data.token.substring(0, 20)}...`);
    }
    
    return data.data.user._id;
  } else {
    logTestResult(`Valid ${role} signup`, false, result.error || result.data);
    return null;
  }
};

const testDuplicateSignup = async (userData, role) => {
  console.log(`\n🧪 Testing duplicate signup for ${role}...`);
  
  const result = await makeSignupRequest(userData);
  
  const isExpectedError = 
    !result.success && 
    result.status === 400 && 
    result.data?.message === 'User with this email/phone already exists';
  
  logTestResult(`Duplicate ${role} signup`, isExpectedError, 
    isExpectedError ? null : `Expected 400 error, got ${result.status}: ${result.data?.message}`);
};

const testMissingFields = async () => {
  console.log('\n🧪 Testing missing required fields...');
  
  const testCases = [
    {
      name: 'Missing name',
      data: { emailOrPhone: 'test@example.com', password: 'password123', securityQuestion: 'Test?', securityAnswer: 'Answer' },
      expectedMessage: 'Name, email/phone, password, security question, and security answer are required'
    },
    {
      name: 'Missing email/phone',
      data: { name: 'Test User', password: 'password123', securityQuestion: 'Test?', securityAnswer: 'Answer' },
      expectedMessage: 'Name, email/phone, password, security question, and security answer are required'
    },
    {
      name: 'Missing password',
      data: { name: 'Test User', emailOrPhone: 'test@example.com', securityQuestion: 'Test?', securityAnswer: 'Answer' },
      expectedMessage: 'Name, email/phone, password, security question, and security answer are required'
    },
    {
      name: 'Missing security question',
      data: { name: 'Test User', emailOrPhone: 'test@example.com', password: 'password123', securityAnswer: 'Answer' },
      expectedMessage: 'Name, email/phone, password, security question, and security answer are required'
    },
    {
      name: 'Missing security answer',
      data: { name: 'Test User', emailOrPhone: 'test@example.com', password: 'password123', securityQuestion: 'Test?' },
      expectedMessage: 'Name, email/phone, password, security question, and security answer are required'
    }
  ];
  
  for (const testCase of testCases) {
    const result = await makeSignupRequest(testCase.data);
    
    const isExpectedError = 
      !result.success && 
      result.status === 400 && 
      result.data?.message === testCase.expectedMessage;
    
    logTestResult(testCase.name, isExpectedError, 
      isExpectedError ? null : `Expected: "${testCase.expectedMessage}", Got: "${result.data?.message}"`);
  }
};

const testInvalidRole = async () => {
  console.log('\n🧪 Testing invalid role...');
  
  const invalidUser = {
    ...testUsers.validResident,
    emailOrPhone: 'invalid-role@example.com',
    role: 'invalid_role'
  };
  
  const result = await makeSignupRequest(invalidUser);
  
  // This should fail due to mongoose validation
  const isExpectedError = !result.success && result.status === 500;
  
  logTestResult('Invalid role signup', isExpectedError, 
    isExpectedError ? null : `Expected 500 error, got ${result.status}`);
};

const testEmptyFields = async () => {
  console.log('\n🧪 Testing empty fields...');
  
  const testCases = [
    {
      name: 'Empty name',
      data: { name: '', emailOrPhone: 'empty@example.com', password: 'password123', securityQuestion: 'Test?', securityAnswer: 'Answer' }
    },
    {
      name: 'Empty email/phone',
      data: { name: 'Test User', emailOrPhone: '', password: 'password123', securityQuestion: 'Test?', securityAnswer: 'Answer' }
    },
    {
      name: 'Empty password',
      data: { name: 'Test User', emailOrPhone: 'empty@example.com', password: '', securityQuestion: 'Test?', securityAnswer: 'Answer' }
    }
  ];
  
  for (const testCase of testCases) {
    const result = await makeSignupRequest(testCase.data);
    
    const isExpectedError = !result.success && result.status === 400;
    
    logTestResult(testCase.name, isExpectedError, 
      isExpectedError ? null : `Expected 400 error, got ${result.status}`);
  }
};

const testDefaultRole = async () => {
  console.log('\n🧪 Testing default role assignment...');
  
  const userWithoutRole = {
    name: 'Default Role User',
    emailOrPhone: 'default-role@example.com',
    password: 'password123',
    securityQuestion: 'Test question?',
    securityAnswer: 'Test answer'
  };
  
  const result = await makeSignupRequest(userWithoutRole);
  
  if (result.success && result.status === 201) {
    const isDefaultRole = result.data.data.user.role === 'resident';
    logTestResult('Default role assignment', isDefaultRole);
  } else {
    logTestResult('Default role assignment', false, result.error || result.data);
  }
};

// Main test runner
const runTests = async () => {
  console.log('🚀 Starting Signup API Tests...');
  console.log(`📍 Testing endpoint: ${API_ENDPOINT}`);
  console.log('=' .repeat(60));
  
  try {
    // Test valid signups for different roles
    const createdUserIds = [];
    
    for (const [role, userData] of Object.entries(testUsers)) {
      const userId = await testValidSignup(userData, role);
      if (userId) {
        createdUserIds.push({ userId, email: userData.emailOrPhone });
      }
      
      // Test duplicate signup
      await testDuplicateSignup(userData, role);
      
      // Wait a bit between requests
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    // Test validation scenarios
    await testMissingFields();
    await testInvalidRole();
    await testEmptyFields();
    await testDefaultRole();
    
    // Print summary
    console.log('\n' + '=' .repeat(60));
    console.log('📊 TEST SUMMARY');
    console.log('=' .repeat(60));
    console.log(`✅ Passed: ${testResults.passed}`);
    console.log(`❌ Failed: ${testResults.failed}`);
    console.log(`📈 Success Rate: ${((testResults.passed / (testResults.passed + testResults.failed)) * 100).toFixed(1)}%`);
    
    if (testResults.errors.length > 0) {
      console.log('\n❌ ERRORS:');
      testResults.errors.forEach((error, index) => {
        console.log(`${index + 1}. ${error.testName}: ${error.error}`);
      });
    }
    
    if (createdUserIds.length > 0) {
      console.log('\n👥 Created Users:');
      createdUserIds.forEach((user, index) => {
        console.log(`${index + 1}. ${user.email} (ID: ${user.userId})`);
      });
    }
    
    console.log('\n🎉 Test run completed!');
    
  } catch (error) {
    console.error('💥 Test runner error:', error.message);
  }
};

// Check if server is running
const checkServer = async () => {
  try {
    const response = await axios.get(BASE_URL, { timeout: 5000 });
    console.log('✅ Server is running');
    return true;
  } catch (error) {
    console.error('❌ Server is not running. Please start the server first:');
    console.error('   npm run dev');
    return false;
  }
};

// Start tests if server is running
const main = async () => {
  const serverRunning = await checkServer();
  if (serverRunning) {
    await runTests();
  }
};

// Run the tests
main().catch(console.error); 