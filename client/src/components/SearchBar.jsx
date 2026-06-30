import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

const categories = ['All', 'Electronics', 'Documents', 'Keys', 'Wallet', 'Clothing', 'Accessories', 'Books', 'Bags', 'Sports', 'Others'];

const SearchBar = ({ onSearch, onFilter }) => {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ type: '', category: '', status: '' });

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(search);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value === 'All' ? '' : value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const clearFilters = () => {
    setFilters({ type: '', category: '', status: '' });
    setSearch('');
    onSearch('');
    onFilter({ type: '', category: '', status: '' });
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="relative">
        <div className="flex items-center bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <div className="pl-5">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search for lost or found items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-4 text-gray-700 placeholder-gray-400 outline-none text-sm"
          />
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 mx-1 rounded-xl transition-colors duration-300 ${showFilters ? 'bg-primary-400 text-white' : 'text-gray-400 hover:bg-gray-100'}`}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
          <button
            type="submit"
            className="gradient-primary text-white px-6 py-4 font-medium text-sm hover:opacity-90 transition-opacity"
          >
            Search
          </button>
        </div>
      </form>

      {/* Filters */}
      {showFilters && (
        <div className="mt-4 p-5 bg-white rounded-2xl shadow-lg border border-gray-100 animate-slide-down">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Filters</h3>
            <button onClick={clearFilters} className="text-sm text-coral-400 hover:text-coral-500 flex items-center gap-1">
              <X className="w-4 h-4" /> Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Type Filter */}
            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">Type</label>
              <div className="flex gap-2">
                {['All', 'lost', 'found'].map((type) => (
                  <button
                    key={type}
                    onClick={() => handleFilterChange('type', type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      (filters.type === type || (type === 'All' && !filters.type))
                        ? 'gradient-primary text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">Category</label>
              <select
                value={filters.category || 'All'}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">Status</label>
              <div className="flex gap-2">
                {['All', 'active', 'resolved'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleFilterChange('status', status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      (filters.status === status || (status === 'All' && !filters.status))
                        ? 'gradient-primary text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;