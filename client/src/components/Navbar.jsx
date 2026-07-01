import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, Menu, X, User, LogOut, Plus, LayoutDashboard, Compass } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowProfile(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            {/* <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              {/* <Search className="w-5 h-5 text-white" /> */}
              {/*<img src="" alt="" />
            </div> */}
            <span className="text-xl font-bold text-gradient hidden sm:block">
              Lost in Campus
            </span>
           </Link> 

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                isActive('/') 
                  ? 'bg-primary-400 text-white shadow-lg shadow-primary-400/30' 
                  : 'text-gray-600 hover:text-primary-400 hover:bg-primary-50'
              }`}
            >
              Home
            </Link>
            <Link
              to="/browse"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                isActive('/browse') 
                  ? 'bg-primary-400 text-white shadow-lg shadow-primary-400/30' 
                  : 'text-gray-600 hover:text-primary-400 hover:bg-primary-50'
              }`}
            >
              <Compass className="w-4 h-4" />
              Browse
            </Link>

            {user ? (
              <>
                <Link
                  to="/report"
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-coral-400 text-white hover:bg-coral-500 transition-all duration-300 flex items-center gap-1 shadow-lg shadow-coral-400/30 hover:shadow-xl hover:shadow-coral-400/40 transform hover:-translate-y-0.5"
                >
                  <Plus className="w-4 h-4" />
                  Report Item
                </Link>
                <Link
                  to="/dashboard"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                    isActive('/dashboard') 
                      ? 'bg-primary-400 text-white shadow-lg shadow-primary-400/30' 
                      : 'text-gray-600 hover:text-primary-400 hover:bg-primary-50'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowProfile(!showProfile)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
                  >
                    <div className="w-8 h-8 gradient-mint rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">
                        {user.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </button>

                  {showProfile && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-slide-down">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setShowProfile(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-400 transition-colors"
                      >
                        <User className="w-4 h-4" />
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-primary-400 hover:bg-primary-50 transition-all duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg text-sm font-medium gradient-primary text-white hover:shadow-lg hover:shadow-primary-400/30 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-slide-down">
          <div className="px-4 py-3 space-y-2">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-400">Home</Link>
            <Link to="/browse" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-400">Browse Items</Link>
            {user ? (
              <>
                <Link to="/report" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg text-white gradient-primary">Report Item</Link>
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-primary-50">Dashboard</Link>
                <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-primary-50">Profile</Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="block w-full text-left px-4 py-2 rounded-lg text-red-500 hover:bg-red-50">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-primary-50">Login</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg text-white gradient-primary text-center">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
