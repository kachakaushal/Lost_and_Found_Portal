import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Tag, FileText, Image, Send, AlertTriangle, CheckCircle } from 'lucide-react';
import { createItem } from '../utils/api';
import toast from 'react-hot-toast';

const categories = ['Electronics', 'Documents', 'Keys', 'Wallet', 'Clothing', 'Accessories', 'Books', 'Bags', 'Sports', 'Others'];

const ReportItem = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    title: '', description: '', category: 'Electronics', type: 'lost',
    location: '', date: new Date().toISOString().split('T')[0], contactInfo: ''
  });
  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      if (imageFile) data.append('image', imageFile);

      await createItem(data);
      toast.success('Item reported successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to report item');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all duration-300 text-sm";

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-slide-up">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Report an <span className="text-gradient">Item</span>
            </h1>
            <p className="text-gray-500 mt-2">Fill in the details to report a lost or found item</p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            {/* Type Selection */}
            <div className="mb-8">
              <label className="text-sm font-semibold text-gray-700 mb-3 block">Item Type</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'lost' })}
                  className={`p-5 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                    formData.type === 'lost'
                      ? 'border-coral-400 bg-coral-400/5 shadow-lg shadow-coral-400/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <AlertTriangle className={`w-8 h-8 ${formData.type === 'lost' ? 'text-coral-400' : 'text-gray-400'}`} />
                  <span className={`font-bold ${formData.type === 'lost' ? 'text-coral-400' : 'text-gray-500'}`}>I Lost Something</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'found' })}
                  className={`p-5 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                    formData.type === 'found'
                      ? 'border-mint-400 bg-mint-400/5 shadow-lg shadow-mint-400/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CheckCircle className={`w-8 h-8 ${formData.type === 'found' ? 'text-mint-400' : 'text-gray-400'}`} />
                  <span className={`font-bold ${formData.type === 'found' ? 'text-mint-400' : 'text-gray-500'}`}>I Found Something</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Item Title *</label>
                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" required value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Black iPhone 14 Pro" className={`${inputClass} pl-12`} />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Description *</label>
                <textarea required rows={4} value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the item in detail - color, brand, distinguishing features..."
                  className={`${inputClass} resize-none`} />
              </div>

              {/* Category & Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Category *</label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className={`${inputClass} pl-12 appearance-none cursor-pointer`}>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="date" required value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className={`${inputClass} pl-12`} />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Location *</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" required value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Where was the item lost/found?" className={`${inputClass} pl-12`} />
                </div>
              </div>

              {/* Contact */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Contact Info (Optional)</label>
                <input type="text" value={formData.contactInfo}
                  onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                  placeholder="Phone number or alternative email" className={inputClass} />
              </div>

              {/* Image Upload */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Image (Optional)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-primary-400 transition-colors duration-300 cursor-pointer"
                  onClick={() => document.getElementById('imageInput').click()}>
                  {imagePreview ? (
                    <div className="relative">
                      <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
                      <button type="button" onClick={(e) => { e.stopPropagation(); setImagePreview(null); setImageFile(null); }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-lg text-xs">Remove</button>
                    </div>
                  ) : (
                    <>
                      <Image className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 text-sm">Click to upload an image</p>
                      <p className="text-gray-400 text-xs mt-1">PNG, JPG up to 5MB</p>
                    </>
                  )}
                  <input id="imageInput" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </div>
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading}
                className="w-full gradient-primary text-white py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-primary-400/30 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Report
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportItem;