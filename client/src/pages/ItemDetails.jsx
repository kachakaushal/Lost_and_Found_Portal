import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, Calendar, Tag, User, Mail, Phone, ArrowLeft, MessageSquare, Send, Trash2, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getItem, deleteItem, createClaim, getItemClaims, updateClaimStatus } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [item, setItem] = useState(null);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [claimData, setClaimData] = useState({ message: '', proofDescription: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data } = await getItem(id);
        setItem(data);

        if (user && data.postedBy._id === user._id) {
          const claimsRes = await getItemClaims(id);
          setClaims(claimsRes.data);
        }
      } catch (error) {
        toast.error('Item not found');
        navigate('/browse');
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await deleteItem(id);
      toast.success('Item deleted successfully');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to delete item');
    }
  };

  const handleClaim = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createClaim({ itemId: id, ...claimData });
      toast.success('Claim submitted successfully!');
      setShowClaimForm(false);
      setClaimData({ message: '', proofDescription: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit claim');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClaimAction = async (claimId, status) => {
    try {
      await updateClaimStatus(claimId, { status });
      toast.success(`Claim ${status}!`);
      const claimsRes = await getItemClaims(id);
      setClaims(claimsRes.data);
      if (status === 'approved') {
        const { data } = await getItem(id);
        setItem(data);
      }
    } catch (error) {
      toast.error('Failed to update claim');
    }
  };

  if (loading) return <LoadingSpinner size="lg" text="Loading item details..." />;
  if (!item) return null;

  const isOwner = user && item.postedBy._id === user._id;
  const isLost = item.type === 'lost';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/browse" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-400 mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Back to Browse
        </Link>

        <div className="animate-slide-up">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Image */}
            <div className="relative h-72 md:h-96 bg-gray-100">
              {item.image ? (
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full flex items-center justify-center ${isLost ? 'bg-gradient-to-br from-coral-400/20 to-coral-400/5' : 'bg-gradient-to-br from-mint-400/20 to-mint-400/5'}`}>
                  <Tag className={`w-24 h-24 ${isLost ? 'text-coral-400' : 'text-mint-400'} opacity-30`} />
                </div>
              )}

              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase text-white ${isLost ? 'bg-coral-400' : 'bg-mint-400'} shadow-lg`}>
                  {item.type}
                </span>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                  item.status === 'active' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{item.title}</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-primary-400" />
                  <div>
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="text-sm font-medium text-gray-700">{item.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Calendar className="w-5 h-5 text-primary-400" />
                  <div>
                    <p className="text-xs text-gray-400">Date</p>
                    <p className="text-sm font-medium text-gray-700">
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Tag className="w-5 h-5 text-primary-400" />
                  <div>
                    <p className="text-xs text-gray-400">Category</p>
                    <p className="text-sm font-medium text-gray-700">{item.category}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Description</h2>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>

              {/* Posted By */}
              <div className="p-4 bg-primary-50 rounded-2xl mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Posted By</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{item.postedBy.name?.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{item.postedBy.name}</p>
                    <p className="text-sm text-gray-500">{item.postedBy.email}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                {isOwner ? (
                  <button onClick={handleDelete}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-50 text-red-500 font-medium hover:bg-red-100 transition-colors">
                    <Trash2 className="w-5 h-5" /> Delete Item
                  </button>
                ) : user && item.status === 'active' ? (
                  <button onClick={() => setShowClaimForm(!showClaimForm)}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-white font-medium hover:shadow-lg transition-all">
                    <MessageSquare className="w-5 h-5" /> Claim This Item
                  </button>
                ) : !user ? (
                  <Link to="/login" className="flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-white font-medium">
                    Login to Claim
                  </Link>
                ) : null}
              </div>

              {/* Claim Form */}
              {showClaimForm && (
                <form onSubmit={handleClaim} className="mt-6 p-6 bg-gray-50 rounded-2xl animate-slide-down">
                  <h3 className="font-semibold text-gray-800 mb-4">Submit a Claim</h3>
                  <textarea required rows={3} value={claimData.message}
                    onChange={(e) => setClaimData({ ...claimData, message: e.target.value })}
                    placeholder="Describe why you believe this item is yours..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all text-sm mb-3 resize-none" />
                  <textarea rows={2} value={claimData.proofDescription}
                    onChange={(e) => setClaimData({ ...claimData, proofDescription: e.target.value })}
                    placeholder="Any proof of ownership? (optional)"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all text-sm mb-4 resize-none" />
                  <button type="submit" disabled={submitting}
                    className="gradient-primary text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:shadow-lg transition-all disabled:opacity-50">
                    {submitting ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="w-4 h-4" /> Submit Claim</>}
                  </button>
                </form>
              )}

              {/* Claims List (for owner) */}
              {isOwner && claims.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Claims ({claims.length})
                  </h3>
                  <div className="space-y-4">
                    {claims.map(claim => (
                      <div key={claim._id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary-400 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">{claim.claimedBy.name?.charAt(0)}</span>
                            </div>
                            <div>
                              <p className="font-medium text-sm">{claim.claimedBy.name}</p>
                              <p className="text-xs text-gray-400">{claim.claimedBy.email}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            claim.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            claim.status === 'approved' ? 'bg-green-100 text-green-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {claim.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{claim.message}</p>
                        {claim.proofDescription && (
                          <p className="text-xs text-gray-500 mb-3">Proof: {claim.proofDescription}</p>
                        )}
                        {claim.status === 'pending' && (
                          <div className="flex gap-2">
                            <button onClick={() => handleClaimAction(claim._id, 'approved')}
                              className="px-4 py-2 bg-green-500 text-white rounded-lg text-xs font-medium hover:bg-green-600 transition-colors flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" /> Approve
                            </button>
                            <button onClick={() => handleClaimAction(claim._id, 'rejected')}
                              className="px-4 py-2 bg-red-500 text-white rounded-lg text-xs font-medium hover:bg-red-600 transition-colors">
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;