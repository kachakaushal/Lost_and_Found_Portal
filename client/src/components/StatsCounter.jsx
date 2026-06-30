import { useState, useEffect } from 'react';
import { Search, MapPin, CheckCircle, Users } from 'lucide-react';

const AnimatedCounter = ({ end, duration = 2000, label, icon: Icon, color }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return (
    <div className="text-center group">
      <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl ${color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-3xl font-bold text-gray-800 mb-1">{count}+</h3>
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  );
};

const StatsCounter = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      <AnimatedCounter end={stats?.totalLost || 150} label="Items Lost" icon={Search} color="bg-coral-400" />
      <AnimatedCounter end={stats?.totalFound || 120} label="Items Found" icon={MapPin} color="bg-mint-400" />
      <AnimatedCounter end={stats?.totalResolved || 89} label="Reunited" icon={CheckCircle} color="bg-primary-400" />
      <AnimatedCounter end={stats?.totalActive || 45} label="Active Reports" icon={Users} color="bg-yellow-400" />
    </div>
  );
};

export default StatsCounter;