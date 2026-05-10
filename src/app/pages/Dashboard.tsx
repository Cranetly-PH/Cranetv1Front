import { useAuth } from '../context/AuthContext';
import { MapPin, Clock, Building2, Phone, Map as MapIcon, Plus, SlidersHorizontal } from 'lucide-react';
import { timeAgo } from '../utils/timeAgo';
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { ProductDetailsModal } from '../components/ProductDetailsModal';
import { MapViewModal } from '../components/MapViewModal';
import { CreateProductModal } from '../components/CreateProductModal';
import { FilterModal } from '../components/FilterModal';

interface ProductListing {
  id: number;
  productName: string;
  supplierName?: string;
  companyName?: string;
  price: string;
  location: string;
  postedAt: Date | string;
  image: string;
  category: string;
  contactNumber?: string;
  description?: string;
}

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const categoryFilter = searchParams.get('category') || 'all';

  const defaultListings: ProductListing[] = [
    {
      id: 1,
      productName: 'Industrial Steel Beams - Grade A',
      supplierName: 'John Steel Co.',
      companyName: 'MetalWorks Inc.',
      price: '$1,250.00',
      location: 'Pittsburgh, PA',
      postedAt: new Date(Date.now() - 9 * 60 * 60 * 1000), // 9 hours ago
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop',
      category: 'Construction Materials',
    },
    {
      id: 2,
      productName: 'Organic Fertilizer - Bulk Supply',
      supplierName: 'GreenGrow Supplies',
      companyName: 'EcoFarm Solutions',
      price: '$45.99',
      location: 'Austin, TX',
      postedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=300&fit=crop',
      category: 'Agriculture',
    },
    {
      id: 3,
      productName: 'LED Lighting Systems - Commercial Grade',
      supplierName: 'BrightTech Electronics',
      companyName: 'LightSystems Corp.',
      price: '$899.00',
      location: 'San Francisco, CA',
      postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      category: 'Electronics',
    },
    {
      id: 4,
      productName: 'Office Furniture Set - Ergonomic',
      supplierName: 'ComfortSpace Ltd.',
      companyName: 'Modern Office Supply',
      price: '$2,450.00',
      location: 'New York, NY',
      postedAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      image: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=400&h=300&fit=crop',
      category: 'Furniture',
    },
    {
      id: 5,
      productName: 'Premium Coffee Beans - Wholesale',
      supplierName: 'Mountain Bean Co.',
      companyName: 'Fresh Roast Traders',
      price: '$125.00',
      location: 'Seattle, WA',
      postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=300&fit=crop',
      category: 'Food & Beverage',
    },
    {
      id: 6,
      productName: 'Industrial Packaging Materials',
      supplierName: 'PackPro Solutions',
      companyName: 'Global Packaging Inc.',
      price: '$350.00',
      location: 'Chicago, IL',
      postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&h=300&fit=crop',
      category: 'Packaging',
    },
  ];

  const [allListings, setAllListings] = useState<ProductListing[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductListing | null>(null);
  const [sortBy, setSortBy] = useState('recent');
  const [showMap, setShowMap] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  useEffect(() => {
    // Load user-posted listings from localStorage
    const userListings = JSON.parse(localStorage.getItem('userListings') || '[]');
    const combinedListings = [
      ...userListings.map((listing: any) => ({
        ...listing,
        postedAt: new Date(listing.postedAt),
        supplierName: user?.name || 'User',
        companyName: user?.type === 'business' ? 'Your Business' : user?.type === 'supplier' ? 'Your Company' : 'Individual',
      })),
      ...defaultListings,
    ];
    setAllListings(combinedListings);
  }, [user]);

  // Filter and sort listings
  let filteredListings = allListings.filter((listing) => {
    const matchesSearch = searchQuery
      ? listing.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.category.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesCategory = categoryFilter === 'all'
      ? true
      : listing.category.toLowerCase().includes(categoryFilter.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  // Apply sorting
  const sortedListings = [...filteredListings].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, ''));
      case 'price-high':
        return parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, ''));
      case 'popularity':
        return Math.random() - 0.5; // Mock popularity
      case 'rating':
        return Math.random() - 0.5; // Mock rating
      default:
        const dateA = typeof a.postedAt === 'string' ? new Date(a.postedAt) : a.postedAt;
        const dateB = typeof b.postedAt === 'string' ? new Date(b.postedAt) : b.postedAt;
        return dateB.getTime() - dateA.getTime();
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">Marketplace</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {sortedListings.length} {sortedListings.length === 1 ? 'product' : 'products'} available
            {searchQuery && ` for "${searchQuery}"`}
            {categoryFilter !== 'all' && ` in ${categoryFilter}`}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <button
            onClick={() => setShowFilterModal(true)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
          <button
            onClick={() => setShowMap(true)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
          >
            <MapIcon className="h-4 w-4" />
            Map View
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Post
          </button>
        </div>
      </div>

      {sortedListings.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No products found matching your criteria.</p>
          <p className="text-sm text-gray-400 mt-2">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedListings.map((listing) => (
          <div
            key={listing.id}
            onClick={() => setSelectedProduct(listing)}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden cursor-pointer"
          >
            <div className="h-48 overflow-hidden">
              <img
                src={listing.image}
                alt={listing.productName}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5 space-y-3">
              <div>
                <div className="flex items-start justify-between">
                  <h3 className="text-lg text-gray-900 line-clamp-2 flex-1">
                    {listing.productName}
                  </h3>
                </div>
                <span className="inline-block mt-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  {listing.category}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Building2 className="h-4 w-4 flex-shrink-0" />
                <div>
                  <p className="text-gray-900">{listing.companyName}</p>
                  <p className="text-xs text-gray-500">by {listing.supplierName}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>{listing.location}</span>
              </div>

              {listing.contactNumber && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span>{listing.contactNumber}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div className="text-2xl text-blue-600">{listing.price}</div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="h-3 w-3" />
                  <span>{timeAgo(typeof listing.postedAt === 'string' ? new Date(listing.postedAt) : listing.postedAt)}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProduct(listing);
                }}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm"
              >
                View Details
              </button>
            </div>
          </div>
          ))}
        </div>
      )}

      <ProductDetailsModal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />

      <MapViewModal
        isOpen={showMap}
        onClose={() => setShowMap(false)}
        products={sortedListings}
      />

      <CreateProductModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />

      <FilterModal
        isOpen={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        selectedCategory={categoryFilter}
        onCategoryChange={(cat) => navigate(`/dashboard?category=${cat}`)}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
    </div>
  );
}
