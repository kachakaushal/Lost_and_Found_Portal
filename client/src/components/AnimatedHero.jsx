import { Search, MapPin, CheckCircle } from 'lucide-react';

const AnimatedHero = () => {
  return (
    <div className="relative">
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Decorative circles */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary-400/10 rounded-full animate-float" />
        <div className="absolute top-32 right-20 w-14 h-14 bg-coral-400/10 rounded-full animate-float-delay" />
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-mint-400/10 rounded-full animate-float" />
        <div className="absolute top-20 right-1/3 w-10 h-10 bg-primary-400/20 rounded-full animate-bounce-slow" />
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-coral-400/10 rounded-full animate-float-delay" />
      </div>

      {/* Hero Cards Animation */}
      <div className="relative flex justify-center items-center min-h-[300px]">
        {/* Card 1 - Lost */}
        <div className="absolute -left-4 top-4 bg-white rounded-2xl shadow-xl p-4 w-48 transform -rotate-6 animate-float">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-coral-400/20 rounded-lg flex items-center justify-center">
              <Search className="w-4 h-4 text-coral-400" />
            </div>
            <span className="text-xs font-bold text-coral-400">LOST</span>
          </div>
          <div className="w-full h-20 bg-gray-100 rounded-lg mb-2" />
          <div className="h-2 bg-gray-200 rounded w-3/4 mb-1" />
          <div className="h-2 bg-gray-100 rounded w-1/2" />
        </div>

        {/* Card 2 - Center */}
        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 w-56 animate-scale-in">
          <div className="w-full h-32 gradient-primary rounded-xl mb-3 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-white animate-pulse-slow" />
          </div>
          <div className="text-center">
            <span className="text-xs font-bold text-mint-400 bg-mint-400/10 px-2 py-1 rounded-full">REUNITED!</span>
            <p className="text-sm font-semibold text-gray-800 mt-2">Item Found Successfully</p>
          </div>
        </div>

        {/* Card 3 - Found */}
        <div className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl p-4 w-48 transform rotate-6 animate-float-delay">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-mint-400/20 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-mint-400" />
            </div>
            <span className="text-xs font-bold text-mint-400">FOUND</span>
          </div>
          <div className="w-full h-20 bg-gray-100 rounded-lg mb-2" />
          <div className="h-2 bg-gray-200 rounded w-2/3 mb-1" />
          <div className="h-2 bg-gray-100 rounded w-1/3" />
        </div>
      </div>
    </div>
  );
};

export default AnimatedHero;