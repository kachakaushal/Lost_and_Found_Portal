import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../utils/api';
import toast from 'react-hot-toast';

/* ─── Wave Input ─── */
const WaveInput = ({ label, type = 'text', required = true, value, onChange, children }) => {
  const chars = label.split('');

  return (
    <div className="wave-group relative" style={{ '--wave-accent': '#5264AE' }}>
      <input
        required={required}
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="input block w-full bg-transparent border-none border-b border-gray-300
          text-base py-2.5 pl-1 text-gray-900 focus:outline-none"
      />
      <span className="bar relative block w-full" />
      <label className="label absolute left-1 top-2.5 flex pointer-events-none text-lg text-gray-400">
        {chars.map((char, i) => (
          <span key={i} className="label-char" style={{ '--i': i }}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </label>
      {children}
    </div>
  );
};

/* ─── Login ─── */
const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await loginUser(formData);
      login(data);
      toast.success(`Welcome back, ${data.name}!`);
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .wave-group .label-char {
          transition: 0.2s ease all;
          transition-delay: calc(var(--i) * 0.05s);
        }
        .wave-group .input:focus ~ label .label-char,
        .wave-group .input:not(:placeholder-shown) ~ label .label-char {
          transform: translateY(-22px);
          font-size: 14px;
          color: #5264AE;
        }
        .wave-group .bar::before,
        .wave-group .bar::after {
          content: '';
          height: 2px;
          width: 0;
          bottom: 0;
          position: absolute;
          background: #5264AE;
          transition: 0.3s ease all;
        }
        .wave-group .bar::before { left: 50%; }
        .wave-group .bar::after { right: 50%; }
        /* Keep underline when focused OR when input has value */
        .wave-group .input:focus ~ .bar::before,
        .wave-group .input:focus ~ .bar::after,
        .wave-group .input:not(:placeholder-shown) ~ .bar::before,
        .wave-group .input:not(:placeholder-shown) ~ .bar::after {
          width: 50%;
        }
      `}</style>

      <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-coral-400/5 -z-10" />

        <div className="w-full max-w-md animate-scale-in">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 animate-float">
                <LogIn className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
              <p className="text-gray-500 mt-2">Sign in to your account</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <WaveInput
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />

              {/* Password */}
              <WaveInput
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              >
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </WaveInput>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full gradient-primary text-white py-3.5 rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-primary-400/30 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Sign In
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="text-center mt-6">
              <p className="text-gray-500 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary-400 font-semibold hover:text-primary-500 transition-colors">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;