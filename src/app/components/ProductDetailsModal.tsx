import { X, MapPin, Phone, Building2, Star, Package, Truck, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: any;
}

export function ProductDetailsModal({ isOpen, onClose, product }: ProductDetailsModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedShipping, setSelectedShipping] = useState('standard');

  if (!isOpen || !product) return null;

  const shippingOptions = [
    { id: 'standard', name: 'Standard Shipping', price: 10, days: '5-7' },
    { id: 'express', name: 'Express Shipping', price: 25, days: '2-3' },
    { id: 'overnight', name: 'Overnight Shipping', price: 50, days: '1' },
  ];

  const reviews = [
    { id: 1, author: 'Sarah Johnson', rating: 5, comment: 'Excellent quality! Highly recommend.', date: '2 weeks ago' },
    { id: 2, author: 'Mike Chen', rating: 4, comment: 'Good product, fast delivery.', date: '1 month ago' },
    { id: 3, author: 'Emily Davis', rating: 5, comment: 'Perfect for our business needs.', date: '1 month ago' },
  ];

  const averageRating = 4.7;
  const totalReviews = 156;
  const unitsSold = 1234;
  const stockAvailable = 450;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-xl text-gray-900 dark:text-white">Product Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <img
                src={product.image}
                alt={product.productName}
                className="w-full h-96 object-cover rounded-lg"
              />
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={product.image}
                    alt={`Thumbnail ${i}`}
                    className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75"
                  />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-2xl text-gray-900 mb-2">{product.productName}</h1>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(averageRating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {averageRating} ({totalReviews} reviews)
                  </span>
                </div>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {product.category}
                </span>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="text-3xl text-blue-600">{product.price}</span>
                <span className="text-sm text-gray-500">{unitsSold} sold</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Building2 className="h-5 w-5" />
                  <div>
                    <p className="text-gray-900">{product.companyName}</p>
                    <p className="text-xs text-gray-500">by {product.supplierName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <MapPin className="h-5 w-5" />
                  <span>{product.location}</span>
                </div>
                {product.contactNumber && (
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Phone className="h-5 w-5" />
                    <span>{product.contactNumber}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Package className="h-5 w-5" />
                  <span className={stockAvailable > 100 ? 'text-green-600' : 'text-orange-600'}>
                    {stockAvailable} units in stock
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-sm text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 text-center border border-gray-300 rounded px-3 py-1"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-sm text-gray-900 mb-3 flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  Shipping Options
                </h3>
                <div className="space-y-2">
                  {shippingOptions.map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center justify-between p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value={option.id}
                          checked={selectedShipping === option.id}
                          onChange={(e) => setSelectedShipping(e.target.value)}
                          className="text-blue-600"
                        />
                        <div>
                          <p className="text-sm text-gray-900">{option.name}</p>
                          <p className="text-xs text-gray-500">{option.days} business days</p>
                        </div>
                      </div>
                      <span className="text-sm text-gray-900">${option.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </button>
                <button className="flex-1 px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                  Pre-Order
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-6">
            <h3 className="text-lg text-gray-900 mb-4">Product Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description || 'High-quality product designed for professional and commercial use. Built with premium materials and tested for durability. Perfect for businesses looking for reliable supplies that meet industry standards.'}
            </p>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-6">
            <h3 className="text-lg text-gray-900 mb-4">Customer Reviews ({totalReviews})</h3>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-100 pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm text-gray-900">{review.author}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-sm text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
