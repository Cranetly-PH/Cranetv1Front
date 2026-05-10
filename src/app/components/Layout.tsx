import { Outlet, Link, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Home, LayoutDashboard, Package, Menu, X, TrendingUp, Moon, Sun, MessageCircle, SlidersHorizontal, ShoppingBag, ShoppingCart, Languages } from 'lucide-react';
import { useState } from 'react';
import { Chatbot } from './Chatbot';
import { CreateProductModal } from './CreateProductModal';
import { SearchButton } from './SearchButton';
import { ProfileDropdown } from './ProfileDropdown';
import { FilterModal } from './FilterModal';
import { OrdersModal } from './OrdersModal';
import { LanguageSelector } from './LanguageSelector';

export function Layout() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [showOrders, setShowOrders] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);

  const handleSearch = (searchQuery: string, category: string) => {
    navigate(`/marketplace?search=${searchQuery}&category=${category}`);
  };


  const getNavigationItems = () => {
    const baseItems = [
      { name: 'Home', path: '/home', icon: Home },
      { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Messages', path: '/messages', icon: MessageCircle },
    ];

    // Show Inventory for business and supplier users
    if (user?.type === 'business' || user?.type === 'supplier') {
      baseItems.splice(3, 0, { name: 'Inventory', path: '/inventory', icon: Package });
    }

    return baseItems;
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link to="/home" className="flex-shrink-0 flex items-center hover:opacity-80 transition-opacity">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <span className="ml-2 text-xl text-gray-900 dark:text-white">EconoConnect</span>
              </Link>
              <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                {navigationItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="inline-flex items-center px-1 pt-1 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:items-center gap-2">
              <SearchButton onSearch={handleSearch} selectedCategory={selectedCategory} />
              <button
                onClick={() => setShowLanguage(!showLanguage)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors relative"
                title="Language"
              >
                <Languages className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                {showLanguage && <LanguageSelector onClose={() => setShowLanguage(false)} />}
              </button>
              <button
                onClick={() => setShowOrders(true)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors relative"
                title="Orders"
              >
                <ShoppingCart className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                {isDark ? (
                  <Sun className="h-5 w-5 text-gray-300" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-700" />
                )}
              </button>
              <ProfileDropdown />
            </div>
            <div className="flex items-center sm:hidden gap-2">
              <SearchButton onSearch={handleSearch} selectedCategory={selectedCategory} />
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                {isDark ? (
                  <Sun className="h-5 w-5 text-gray-300" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-700" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-gray-200 dark:border-gray-700">
            <div className="pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-4 py-2 text-base text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="pt-4 pb-3 border-t border-gray-200 dark:border-gray-700">
              <div className="px-4 mb-3">
                <ProfileDropdown />
              </div>
            </div>
          </div>
        )}
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <Chatbot />
      <CreateProductModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <OrdersModal
        isOpen={showOrders}
        onClose={() => setShowOrders(false)}
      />
    </div>
  );
}
