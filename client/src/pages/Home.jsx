import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Users, Zap, Search, Eye } from 'lucide-react';
import AnimatedHero from '../components/AnimatedHero';
import StatsCounter from '../components/StatsCounter';
import ItemCard from '../components/ItemCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getItems, getStats } from '../utils/api';

const Home = () => {
  const [recentItems, setRecentItems] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [itemsRes, statsRes] = await Promise.all([
          getItems({ limit: 6, status: 'active' }),
          getStats()
        ]);
        setRecentItems(itemsRes.data.items);
        setStats(statsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const features = [
    { icon: Zap, title: 'Quick Reporting', desc: 'Report lost or found items in under a minute', color: 'bg-primary-400' },
    { icon: Search, title: 'Smart Search', desc: 'Find items with advanced filters and categories', color: 'bg-coral-400' },
    { icon: Shield, title: 'Secure Claims', desc: 'Verified claim process to ensure rightful ownership', color: 'bg-mint-400' },
    { icon: Clock, title: 'Real-time Updates', desc: 'Get notified when someone finds your item', color: 'bg-yellow-400' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-coral-400/5" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
                Trusted by 1000+ users
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                Find What's{' '}
                <span className="text-gradient">Lost</span>,{' '}
                <br />
                Return What's{' '}
                <span className="text-gradient">Found</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                Your trusted platform for reporting and recovering lost items. 
                Connect with your community and help reunite people with their belongings.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/report"
                  className="group gradient-primary text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-primary-400/30 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
                >
                  Report an Item
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/browse"
                  className="group bg-white text-gray-800 px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2 border border-gray-200"
                >
                  <Eye className="w-5 h-5" />
                  Browse Items
                </Link>
              </div>
            </div>

            {/* Right - Animated Hero */}
            <div className="hidden lg:block">
              <AnimatedHero />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StatsCounter stats={stats} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple steps to help you find your lost items or return found ones
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 text-center"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Items Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Recent <span className="text-gradient">Reports</span>
              </h2>
              <p className="text-gray-600">Latest lost and found item reports</p>
            </div>
            <Link
              to="/browse"
              className="hidden md:flex items-center gap-2 text-primary-400 font-semibold hover:text-primary-500 transition-colors group"
            >
              View All
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : recentItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentItems.map((item, index) => (
                <ItemCard key={item._id} item={item} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600">No items reported yet</h3>
              <p className="text-gray-400 mt-2">Be the first to report a lost or found item</p>
            </div>
          )}

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 text-primary-400 font-semibold"
            >
              View All Items <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-primary rounded-3xl p-12 text-center text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Lost Something? Found Something?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                Don't wait! Report it now and increase your chances of getting it back or helping someone find their belongings.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/report"
                  className="bg-white text-primary-400 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  Report Now
                </Link>
                <Link
                  to="/register"
                  className="bg-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;