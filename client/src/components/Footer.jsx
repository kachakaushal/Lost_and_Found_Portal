import { Link } from 'react-router-dom';
import { Search, Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Lost & Found</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Helping people reconnect with their lost belongings. Report lost items,
              find what you're looking for, and make someone's day better.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-400 transition-colors duration-300">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-400 transition-colors duration-300">
                <Phone className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-400 transition-colors duration-300">
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link to="/browse" className="hover:text-primary-400 transition-colors">Browse Items</Link></li>
              <li><Link to="/report" className="hover:text-primary-400 transition-colors">Report Item</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-400 transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><span className="hover:text-primary-400 transition-colors cursor-pointer">Electronics</span></li>
              <li><span className="hover:text-primary-400 transition-colors cursor-pointer">Documents</span></li>
              <li><span className="hover:text-primary-400 transition-colors cursor-pointer">Keys & Wallets</span></li>
              <li><span className="hover:text-primary-400 transition-colors cursor-pointer">Accessories</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-coral-400 animate-pulse" /> by Your Team © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;