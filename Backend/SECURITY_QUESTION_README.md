# Security Question Password Reset Implementation

This document describes the implementation of the security question-based password reset functionality for the EzyGate application.

## Overview

The security question feature allows users to reset their password by answering a security question they set during registration. This provides a secure alternative to email-based password reset.

## Features Implemented

### Backend (Node.js + Express + MongoDB)

1. **User Model Updates**
   - Added `securityQuestion` and `securityAnswer` fields to the user schema
   - Security answers are hashed using bcrypt for security

2. **New API Endpoints**
   - `POST /api/users/check-email` - Check if email exists and return security question
   - `POST /api/users/verify-security-answer` - Verify security answer and generate reset token
   - `POST /api/users/reset-password` - Reset password using reset token

3. **Security Features**
   - Reset tokens expire after 15 minutes
   - Security answers are case-insensitive and trimmed
   - All sensitive data is properly hashed

### Frontend (React + Tailwind CSS)

1. **Updated Components**
   - **Signup**: Added security question and answer fields
   - **ForgotPassword**: Email validation and security question retrieval
   - **SecurityQuestion**: Display question and verify answer
   - **ResetPassword**: Set new password with validation

2. **User Experience**
   - Beautiful, responsive UI with Tailwind CSS
   - Real-time validation and error handling
   - Loading states and success messages
   - Smooth navigation between steps

## API Endpoints

### 1. Check Email
```http
POST /api/users/check-email
Content-Type: application/json

{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email found",
  "data": {
    "securityQuestion": "What was the name of your first pet?"
  }
}
```

### 2. Verify Security Answer
```http
POST /api/users/verify-security-answer
Content-Type: application/json

{
  "email": "user@example.com",
  "answer": "Fluffy"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Security answer verified successfully",
  "data": {
    "resetToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. Reset Password
```http
POST /api/users/reset-password
Content-Type: application/json

{
  "email": "user@example.com",
  "newPassword": "NewSecurePass123",
  "resetToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

## Security Questions Available

Users can choose from the following security questions during registration:

1. What was the name of your first pet?
2. In which city were you born?
3. What was your mother's maiden name?
4. What was the name of your first school?
5. What is your favorite color?
6. What was your childhood nickname?
7. What is the name of the street you grew up on?
8. What is your favorite movie?

## Password Requirements

New passwords must meet the following criteria:
- At least 6 characters long
- Contains at least one uppercase letter
- Contains at least one lowercase letter
- Contains at least one number

## Testing

A test script is provided to verify the functionality:

```bash
cd Backend
node test-security-question.js
```

This script will:
1. Register a test user
2. Check email and retrieve security question
3. Verify security answer
4. Reset password
5. Test login with new password

## Error Handling

The system provides appropriate error messages for:
- Email not found
- Incorrect security answer
- Invalid or expired reset token
- Password validation failures
- Network errors

## Security Considerations

1. **Hashed Security Answers**: All security answers are hashed using bcrypt
2. **Token Expiration**: Reset tokens expire after 15 minutes
3. **Case Insensitive**: Security answers are case-insensitive for user convenience
4. **Input Validation**: All inputs are validated on both frontend and backend
5. **Rate Limiting**: Consider implementing rate limiting for production use

## Usage Flow

1. **Registration**: User sets security question and answer during signup
2. **Forgot Password**: User enters email address
3. **Security Question**: System displays the user's security question
4. **Answer Verification**: User provides answer, system verifies and generates reset token
5. **Password Reset**: User sets new password using the reset token
6. **Login**: User can now login with the new password

## Future Enhancements

1. **Multiple Security Questions**: Allow users to set multiple security questions
2. **Custom Questions**: Allow users to create their own security questions
3. **Backup Methods**: Implement email-based backup for password reset
4. **Audit Logging**: Log password reset attempts for security monitoring
5. **Rate Limiting**: Implement rate limiting to prevent brute force attacks 