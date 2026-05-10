import { useNavigate } from 'react-router';
import { MapPin, Clock, Building2, Send, Package as PackageIcon } from 'lucide-react';
import { PostProductPrompt } from '../components/PostProductPrompt';
import { CreateProductModal } from '../components/CreateProductModal';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { timeAgo } from '../utils/timeAgo';
import { ProductDetailsModal } from '../components/ProductDetailsModal';

interface Post {
  id: number;
  type: 'product' | 'supply' | 'request';
  productName: string;
  supplierName?: string;
  companyName?: string;
  businessName?: string;
  price: string;
  budget?: string;
  location: string;
  postedAt: Date | string;
  image: string;
  category: string;
  description?: string;
  quantity?: number;
  deadline?: string;
}

export function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Post | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Sample posts combining products, supplies, and requests
    const defaultPosts: Post[] = [
      {
        id: 1,
        type: 'product',
        productName: 'Industrial Steel Beams - Grade A',
        supplierName: 'John Steel Co.',
        companyName: 'MetalWorks Inc.',
        price: '$1,250.00',
        location: 'Pittsburgh, PA',
        postedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop',
        category: 'Construction Materials',
      },
      {
        id: 2,
        type: 'request',
        productName: 'Office Furniture - Ergonomic Chairs',
        businessName: 'TechStartup Inc.',
        budget: '$5,000',
        quantity: 50,
        location: 'San Francisco, CA',
        postedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
        image: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=400&h=300&fit=crop',
        category: 'Furniture',
        deadline: '2026-05-15',
      },
      {
        id: 3,
        type: 'supply',
        productName: 'Premium Coffee Beans - Wholesale',
        supplierName: 'Mountain Bean Co.',
        companyName: 'Fresh Roast Traders',
        price: '$125.00',
        location: 'Seattle, WA',
        postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=300&fit=crop',
        category: 'Food & Beverage',
      },
      {
        id: 4,
        type: 'product',
        productName: 'LED Lighting Systems - Commercial Grade',
        supplierName: 'BrightTech Electronics',
        companyName: 'LightSystems Corp.',
        price: '$899.00',
        location: 'San Francisco, CA',
        postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        category: 'Electronics',
      },
      {
        id: 5,
        type: 'request',
        productName: 'Industrial Packaging Materials - Bulk Order',
        businessName: 'Global Logistics Co.',
        budget: '$15,000',
        quantity: 1000,
        location: 'Chicago, IL',
        postedAt: new Date(Date.now() - 7 * 60 * 60 * 1000),
        image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&h=300&fit=crop',
        category: 'Packaging',
        deadline: '2026-05-20',
      },
      {
        id: 6,
        type: 'supply',
        productName: 'Organic Fertilizer - Bulk Supply',
        supplierName: 'GreenGrow Supplies',
        companyName: 'EcoFarm Solutions',
        price: '$45.99',
        location: 'Austin, TX',
        postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=300&fit=crop',
        category: 'Agriculture',
      },
    ];

    // Load user-posted listings
    const userListings = JSON.parse(localStorage.getItem('userListings') || '[]');
    const combinedPosts = [
      ...userListings.map((listing: any) => ({
        ...listing,
        type: 'product',
        postedAt: new Date(listing.postedAt),
        supplierName: user?.name || 'User',
      })),
      ...defaultPosts,
    ].sort((a, b) => {
      const dateA = typeof a.postedAt === 'string' ? new Date(a.postedAt) : a.postedAt;
      const dateB = typeof b.postedAt === 'string' ? new Date(b.postedAt) : b.postedAt;
      return dateB.getTime() - dateA.getTime();
    });

    setPosts(combinedPosts);
  }, [user]);

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'product':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'supply':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'request':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Post Product Prompt */}
      <PostProductPrompt onOpenModal={() => setIsCreateModalOpen(true)} />

      {/* Feed Header */}
      <div>
        <h1 className="text-2xl text-gray-900 dark:text-white">Feed</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Latest products, supplies, and requests from the community
        </p>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    {post.type === 'request'
                      ? post.businessName?.charAt(0).toUpperCase()
                      : post.supplierName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {post.type === 'request' ? post.businessName : post.supplierName}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {timeAgo(typeof post.postedAt === 'string' ? new Date(post.postedAt) : post.postedAt)}
                      </p>
                      <span className={`px-2 py-0.5 rounded text-xs ${getPostTypeColor(post.type)}`}>
                        {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <h3 className="text-lg text-gray-900 dark:text-white mb-1">{post.productName}</h3>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{post.location}</span>
                  </div>
                  <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                    {post.category}
                  </span>
                </div>
              </div>

              <div
                onClick={() => setSelectedProduct(post)}
                className="mb-3 rounded-lg overflow-hidden cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.productName}
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="flex items-center justify-between">
                {post.type === 'request' ? (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Budget</p>
                    <p className="text-xl text-purple-600">{post.budget}</p>
                    {post.quantity && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">Quantity: {post.quantity} units</p>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Price</p>
                    <p className="text-xl text-blue-600">{post.price}</p>
                  </div>
                )}
                <button
                  onClick={() => setSelectedProduct(post)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm flex items-center gap-2"
                >
                  {post.type === 'request' ? (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Offer
                    </>
                  ) : (
                    <>
                      <PackageIcon className="h-4 w-4" />
                      View Details
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CreateProductModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

      <ProductDetailsModal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />
    </div>
  );
}
