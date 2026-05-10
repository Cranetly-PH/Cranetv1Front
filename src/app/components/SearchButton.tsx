import { useState, useRef, useEffect } from 'react';
import { Search, Clock, TrendingUp } from 'lucide-react';

interface SearchButtonProps {
  onSearch: (query: string, category: string) => void;
  selectedCategory: string;
}

export function SearchButton({ onSearch, selectedCategory }: SearchButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    setRecentSearches(searches);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestedProducts = [
    'Industrial Steel Beams',
    'Organic Fertilizer',
    'LED Lighting Systems',
    'Office Furniture',
    'Premium Coffee Beans',
    'Packaging Materials',
  ];

  const popularSearches = [
    'clothes',
    'food supplies',
    'raw materials',
    'electronics',
    'furniture',
  ];

  const filteredSuggestions = query
    ? suggestedProducts.filter((p) =>
        p.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    const searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    const updatedSearches = [
      searchQuery,
      ...searches.filter((s: string) => s !== searchQuery),
    ].slice(0, 5);
    localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
    setRecentSearches(updatedSearches);

    onSearch(searchQuery, selectedCategory);
    setIsOpen(false);
    setQuery('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
      >
        <Search className="h-5 w-5 text-gray-700 dark:text-gray-300" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 max-h-96 overflow-y-auto">
          <div className="p-3 border-b border-gray-200 dark:border-gray-700">
            <form onSubmit={handleSubmit}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, suppliers..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
              </div>
            </form>
          </div>

          {query && filteredSuggestions.length > 0 && (
            <div className="p-2">
              <p className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400 uppercase">Suggestions</p>
              {filteredSuggestions.slice(0, 5).map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSearch(suggestion)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md flex items-center gap-3"
                >
                  <Search className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-900 dark:text-white">{suggestion}</span>
                </button>
              ))}
            </div>
          )}

          {!query && recentSearches.length > 0 && (
            <div className="p-2 border-t border-gray-100 dark:border-gray-700">
              <p className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400 uppercase flex items-center gap-2">
                <Clock className="h-3 w-3" />
                Recent Searches
              </p>
              {recentSearches.map((search, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSearch(search)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md flex items-center gap-3"
                >
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-900 dark:text-white">{search}</span>
                </button>
              ))}
            </div>
          )}

          {!query && (
            <div className="p-2 border-t border-gray-100 dark:border-gray-700">
              <p className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400 uppercase flex items-center gap-2">
                <TrendingUp className="h-3 w-3" />
                Popular Searches
              </p>
              {popularSearches.map((search, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSearch(search)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md flex items-center gap-3"
                >
                  <TrendingUp className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-900 dark:text-white">{search}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
