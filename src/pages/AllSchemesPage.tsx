import { useState, useEffect } from 'react';
import { ArrowLeft, Search, Building2, Sparkles, CheckCircle2, FileText, ChevronRight } from 'lucide-react';
import { Scheme, getAllSchemes } from '../services/api';
import SchemeDetailModal, { getCategoryStyle } from '../components/SchemeDetailModal';

interface AllSchemesPageProps {
  onNavigate: (page: string) => void;
}

export default function AllSchemesPage({ onNavigate }: AllSchemesPageProps) {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [filteredSchemes, setFilteredSchemes] = useState<Scheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  useEffect(() => {
    async function fetchSchemes() {
      setIsLoading(true);
      try {
        const response = await getAllSchemes();
        if (response.success && response.schemes) {
          setSchemes(response.schemes);
          setFilteredSchemes(response.schemes);
        } else {
          setError(response.message || 'Failed to load schemes.');
        }
      } catch (err) {
        setError('Failed to connect to the server.');
      } finally {
        setIsLoading(false);
      }
    }
    fetchSchemes();
  }, []);

  useEffect(() => {
    let result = schemes;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.scheme_name.toLowerCase().includes(query) || 
        (s.category && s.category.some(c => c.toLowerCase().includes(query)))
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(s => 
        s.category && s.category.some(c => c.toLowerCase() === selectedCategory.toLowerCase())
      );
    }

    setFilteredSchemes(result);
  }, [searchQuery, selectedCategory, schemes]);

  const categories = ['All', 'Agriculture', 'Education', 'Business', 'Housing', 'Health', 'Finance'];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft size={18} />
              </button>
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-green-700 shadow-md">
                  <Building2 size={16} className="text-white" />
                  <Sparkles size={9} className="text-yellow-300 absolute -top-1 -right-1" />
                </div>
                <div className="leading-none">
                  <span className="font-bold text-base text-gray-900">Explore All Schemes</span>
                  <p className="text-[10px] text-green-600 font-medium mt-0.5">Government Directory</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm text-sm"
              placeholder="Search schemes by name or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50 hover:text-green-700 hover:border-green-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-green-700">
            <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="font-medium">Loading schemes directory...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
              <X className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Failed to load schemes</h3>
            <p className="text-gray-500">{error}</p>
          </div>
        ) : filteredSchemes.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No schemes found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme) => {
              const { icon: Icon, color } = getCategoryStyle(scheme.category || []);
              return (
                <div 
                  key={scheme.id}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 line-clamp-2 leading-tight">{scheme.scheme_name}</h4>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {scheme.category?.slice(0, 2).map((cat, idx) => (
                          <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600 border border-gray-200">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4">
                      {scheme.description || 'Description not available.'}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedScheme(scheme)}
                    className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl transition-all active:scale-95 mt-auto"
                  >
                    <FileText size={16} />
                    View Details
                    <ChevronRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Scheme Detail Modal */}
      {selectedScheme && (
        <SchemeDetailModal
          selectedScheme={selectedScheme}
          onClose={() => setSelectedScheme(null)}
          schemesList={schemes}
        />
      )}
    </div>
  );
}
