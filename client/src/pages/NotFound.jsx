import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center animate-scale-in">
        {/* 404 Text */}
        <div className="relative mb-8">
          <h1 className="text-[150px] md:text-[200px] font-extrabold text-gray-100 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 gradient-primary rounded-3xl flex items-center justify-center animate-float shadow-2xl shadow-primary-400/30">
              <Search className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-3">Page Not Found</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Looks like this page got lost too! Let's help you find your way back.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/"
            className="gradient-primary text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-primary-400/30 transition-all transform hover:-translate-y-0.5">
            <Home className="w-5 h-5" /> Go Home
          </Link>
          <Link to="/browse"
            className="bg-white text-gray-700 px-8 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all border border-gray-200">
            <Search className="w-5 h-5" /> Browse Items
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
