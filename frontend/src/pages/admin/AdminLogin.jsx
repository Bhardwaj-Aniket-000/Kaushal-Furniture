import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { LogIn } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials. Use admin@kaushalschoolfurniture.in / admin@123');
    }
  };

  return (
    <div className='min-h-screen bg-linear-to-r from-blue-600 to-blue-800 flex items-center justify-center px-4'>
      <div className='bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md'>
        <div className='text-center mb-8'>
          <div className='bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4'>
            <LogIn size={32} />
          </div>
          <h1 className='text-3xl font-bold text-gray-900'>Admin Login</h1>
          <p className='text-gray-600 mt-2'>Kaushal School Furniture</p>
        </div>
        <form onSubmit={handleSubmit} className='space-y-6'>
          {error && <div className='bg-red-50 text-red-600 p-3 rounded-lg text-sm'>{error}</div>}
          <div>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>Email</label>
            <input type='email' required value={email} onChange={(e) => setEmail(e.target.value)} className='input-field' placeholder='admin@kaushalschoolfurniture.in' />
          </div>
          <div>
            <label className='block text-sm font-semibold text-gray-700 mb-2'>Password</label>
            <input type='password' required value={password} onChange={(e) => setPassword(e.target.value)} className='input-field' placeholder='Enter password' />
          </div>
          <button type='submit' className='btn-primary w-full'>Login</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
