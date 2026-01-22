import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../store/slices/authSlice';
import { setProducts } from '../store/slices/productSlice';
import { setPrograms, setModules, setSubjects, setSessions } from '../store/slices/programSlice';
import { demoUsers, demoProducts, demoPrograms, demoModules, demoSessions } from '../data/demoData';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize demo data
    dispatch(setProducts(demoProducts));
    dispatch(setPrograms(demoPrograms));
    dispatch(setModules(demoModules));
    dispatch(setSubjects([]));
    dispatch(setSessions(demoSessions));
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = demoUsers[credentials.email];
      if (user && credentials.password === 'password') {
        dispatch(loginSuccess({
          user,
          token: 'mock-jwt-token'
        }));
        navigate('/dashboard');
      } else {
        alert('Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Learning Management Admin
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Role-Based Access Control System
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
              />
            </div>
            <div>
              <input
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>

          <div className="bg-gray-50 p-4 rounded-md">
            <p className="text-sm font-medium text-gray-900 mb-2">Demo Accounts (Password: password):</p>
            <div className="space-y-1 text-xs text-gray-600">
              <p><strong>Product Manager:</strong> pm@admin.com - Full access</p>
              <p><strong>Super Admin:</strong> sa@admin.com - Product level access</p>
              <p><strong>Course FP:</strong> course@admin.com - Full session access</p>
              <p><strong>Account FP:</strong> account@admin.com - View only sessions</p>
              <p><strong>Marketing FP:</strong> marketing@admin.com - View only sessions</p>
              <p><strong>Mentor FP:</strong> mentor@admin.com - View only sessions</p>
              <p><strong>Tech FP:</strong> tech@admin.com - No session access</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;