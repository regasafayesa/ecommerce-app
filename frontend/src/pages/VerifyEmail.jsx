import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      api.get(`/auth/verify/${token}`)
        .then(() => {
          setStatus('success');
          setMessage('Email verified successfully! You can now login.');
        })
        .catch((error) => {
          setStatus('error');
          setMessage(error.response?.data?.error || 'Verification failed');
        });
    } else {
      setStatus('error');
      setMessage('No verification token provided');
    }
  }, [searchParams]);

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
      {status === 'loading' && (
        <div>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p>Verifying email...</p>
        </div>
      )}

      {status === 'success' && (
        <div>
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h2 className="text-2xl font-bold mb-4">Email Verified!</h2>
          <p className="text-gray-600 mb-6">{message}</p>
          <a
            href="/login"
            className="bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 inline-block"
          >
            Go to Login
          </a>
        </div>
      )}

      {status === 'error' && (
        <div>
          <div className="text-red-500 text-5xl mb-4">✗</div>
          <h2 className="text-2xl font-bold mb-4">Verification Failed</h2>
          <p className="text-gray-600 mb-6">{message}</p>
        </div>
      )}
    </div>
  );
};

export default VerifyEmail;
