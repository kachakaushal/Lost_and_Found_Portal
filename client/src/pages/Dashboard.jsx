import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Package, Search, CheckCircle, Clock, Trash2, Eye, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserItems, deleteItem, getUserClaims } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('items');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [itemsRes, claimsRes] = await Promise.all([
          getUserItems(),
          getUserClaims()
        ]);
        setItems(itemsRes.data);
        setClaims(claimsRes.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await deleteItem(id);
      setItems(items.filter(item => item._id !== id));
      toast.success('Item deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const stats = {
    total: items.length,
    lost: items.filter(i => i.type === 'lost').length,
    found: items.filter(i => i.type === 'found').length,
    resolved: items.filter(i => i.status === 'resolved').length
  };

  if (loading) return <LoadingSpinner size="lg" text="Loading dashboard..." />;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, <span className="text-gradient">{user?.name}</span> 👋
          </h1>
          <p className="text-gray-500 mt-1">Here's your activity overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Items', value: stats.total, icon: Package, color: 'bg-primary-400', bg: 'bg-primary-50' },
            { label: 'Lost', value: stats.lost, icon: AlertTriangle, color: 'bg-coral-400', bg: 'bg-red-50' },
            { label: 'Found', value: stats.found, icon: Search, color: 'bg-mint-400', bg: 'bg-green-50' },
            { label: 'Resolved', value: stats.resolved, icon: CheckCircle, color: 'bg-blue-500', bg: 'bg-blue-50' }
          ].map((stat, i) => (
            <div key={i} className={`${stat.bg} p-5 rounded-2xl animate-scale-in`} style={{ animationDelay: `${i * 100}ms` }}>
              <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2">
            <button onClick={() => setActiveTab('items')}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${activeTab === 'items' ? 'gradient-primary text-white shadow-lg' : 'bg-white text-gray-600 shadow'}`}>
              My Items ({items.length})
            </button>
            <button onClick={() => setActiveTab('claims')}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${activeTab === 'claims' ? 'gradient-primary text-white shadow-lg' : 'bg-white text-gray-600 shadow'}`}>
              My Claims ({claims.length})
            </button>
          </div>
          <Link to="/report"
            className="gradient-primary text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 hover:shadow-lg transition-all transform hover:-translate-y-0.5">
            <Plus className="w-4 h-4" /> Report Item
          </Link>
        </div>

        {/* Content */}
        {activeTab === 'items' ? (
          items.length > 0 ? (
            <div className="grid gap-4">
              {items.map((item, i) => (
                <div key={item._id} className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-4 hover:shadow-lg transition-all animate-slide-up"
                  style={{ animationDelay: `${i * 50}ms` }}>
                  {/* Thumbnail */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                    {item.image ? (
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className={`w-full h-full flex items-center justify-center ${item.type === 'lost' ? 'bg-coral-400/10' : 'bg-mint-400/10'}`}>
                        <Package className={`w-6 h-6 ${item.type === 'lost' ? 'text-coral-400' : 'text-mint-400'}`} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-800 truncate">{item.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${
                        item.type === 'lost' ? 'bg-coral-400/10 text-coral-400' : 'bg-mint-400/10 text-mint-400'
                      }`}>{item.type}</span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{item.location} • {item.category}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>{item.status}</span>
                      <span className="text-xs text-gray-400">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link to={`/item/${item._id}`} className="p-2 rounded-lg bg-primary-50 text-primary-400 hover:bg-primary-100 transition-colors">
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button onClick={() => handleDelete(item._id)} className="p-2 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl shadow">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600">No items reported yet</h3>
              <p className="text-gray-400 mt-2 mb-6">Start by reporting a lost or found item</p>
              <Link to="/report" className="gradient-primary text-white px-6 py-3 rounded-xl font-medium inline-flex items-center gap-2">
                <Plus className="w-5 h-5" /> Report Item
              </Link>
            </div>
          )
        ) : (
          claims.length > 0 ? (
            <div className="grid gap-4">
              {claims.map((claim, i) => (
                <div key={claim._id} className="bg-white rounded-2xl shadow-md p-5 animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden">
                        {claim.item?.image ? (
                          <img src={claim.item.image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-primary-50 flex items-center justify-center">
                            <Package className="w-5 h-5 text-primary-400" />
                          </div>
                        )}
                      </div>
                      <div>
                        <Link to={`/item/${claim.item?._id}`} className="font-semibold text-gray-800 hover:text-primary-400 transition-colors">
                          {claim.item?.title}
                        </Link>
                        <p className="text-xs text-gray-400">{new Date(claim.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      claim.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      claim.status === 'approved' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>{claim.status}</span>
                  </div>
                  <p className="text-sm text-gray-600">{claim.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl shadow">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600">No claims yet</h3>
              <p className="text-gray-400 mt-2">Browse items and submit claims</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

// Import missing icon
import { MessageSquare } from 'lucide-react';

export default Dashboard;