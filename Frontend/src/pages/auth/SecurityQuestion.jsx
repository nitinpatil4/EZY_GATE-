import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const SecurityQuestion = () => {
  const [answer, setAnswer] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Get email from sessionStorage
    const email = sessionStorage.getItem('resetEmail');
    if (!email) {
      navigate('/forgot-password');
      return;
    }

    // Get security question from the previous step
    const getSecurityQuestion = async () => {
      try {
        const response = await authService.checkEmail(email);
        setSecurityQuestion(response.data.securityQuestion);
      } catch (error) {
        setError('Failed to load security question. Please try again.');
      }
    };

    getSecurityQuestion();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!answer.trim()) {
      setError('Please answer the security question.');
      return;
    }

    setIsLoading(true);

    try {
      const email = sessionStorage.getItem('resetEmail');
      const response = await authService.verifySecurityAnswer(email, answer.trim());
      
      setSuccess('Answer verified! Redirecting to password reset...');
      
      // Store reset token for the next step
      sessionStorage.setItem('resetToken', response.data.resetToken);
      
      // Redirect to reset password page after a short delay
      setTimeout(() => {
        navigate('/reset-password');
      }, 1500);
    } catch (error) {
      setError(error.message || 'Incorrect answer. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    sessionStorage.removeItem('resetEmail');
    navigate('/forgot-password');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-8">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      </div>

      {/* Form Card */}
      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
            Security Question
          </h2>
          <p className="text-sm text-gray-600">
            Answer your security question to continue
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm flex items-center">
              <span className="mr-2">✅</span>
              {success}
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm flex items-center">
              <span className="mr-2">⚠️</span>
              {error}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Security Question */}
          <div>
            <label className="block text-gray-700 mb-1 font-semibold text-xs">
              Security Question
            </label>
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-gray-800 text-sm font-medium">
                {securityQuestion || 'Loading security question...'}
              </p>
            </div>
          </div>

          {/* Answer */}
          <div>
            <label htmlFor="answer" className="block text-gray-700 mb-1 font-semibold text-xs">
              Your Answer
            </label>
            <input
              type="text"
              id="answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm bg-gray-50"
              placeholder="Enter your answer"
              disabled={isLoading}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !securityQuestion}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-xl font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Verifying...
              </div>
            ) : (
              'Verify Answer'
            )}
          </button>
        </form>

        {/* Back Button */}
        <div className="text-center mt-6">
          <button
            onClick={handleBack}
            className="text-blue-600 hover:underline text-sm"
          >
            ← Back to Email Entry
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecurityQuestion; 