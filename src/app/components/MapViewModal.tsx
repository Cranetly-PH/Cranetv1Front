import { X, MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';

interface MapViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: any[];
}

export function MapViewModal({ isOpen, onClose, products }: MapViewModalProps) {
  const [selectedPin, setSelectedPin] = useState<any>(null);

  if (!isOpen) return null;

  // Mock map coordinates for products based on location
  const getCoordinates = (location: string) => {
    const cityCoords: { [key: string]: { x: number; y: number } } = {
      'Pittsburgh, PA': { x: 70, y: 35 },
      'Austin, TX': { x: 45, y: 65 },
      'San Francisco, CA': { x: 10, y: 45 },
      'New York, NY': { x: 80, y: 30 },
      'Seattle, WA': { x: 8, y: 15 },
      'Chicago, IL': { x: 62, y: 38 },
    };
    return cityCoords[location] || { x: 50, y: 50 };
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full h-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl text-gray-900 flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Map View - Product Locations
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-green-50 overflow-hidden">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Map Pins */}
          <div className="absolute inset-0">
            {products.map((product) => {
              const coords = getCoordinates(product.location);
              return (
                <button
                  key={product.id}
                  onClick={() => setSelectedPin(product)}
                  className="absolute transform -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform"
                  style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                >
                  <MapPin className="h-8 w-8 text-red-600 fill-red-400 drop-shadow-lg" />
                </button>
              );
            })}
          </div>

          {/* Selected Product Info Card */}
          {selectedPin && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-2xl p-4 max-w-md w-full mx-4">
              <button
                onClick={() => setSelectedPin(null)}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex gap-4">
                <img
                  src={selectedPin.image}
                  alt={selectedPin.productName}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="text-sm text-gray-900 line-clamp-2">
                    {selectedPin.productName}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{selectedPin.companyName}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <MapPin className="h-3 w-3 text-gray-400" />
                    <span className="text-xs text-gray-600">{selectedPin.location}</span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg text-blue-600">{selectedPin.price}</span>
                    <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Map Legend */}
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4">
            <h3 className="text-sm text-gray-900 mb-2">Legend</h3>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <MapPin className="h-4 w-4 text-red-600 fill-red-400" />
              <span>{products.length} Products</span>
            </div>
          </div>

          {/* Location Labels */}
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4">
            <h3 className="text-sm text-gray-900 mb-2">Locations</h3>
            <div className="space-y-1 text-xs text-gray-600">
              {Array.from(new Set(products.map(p => p.location))).map((location) => (
                <div key={location} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span>{location}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            Click on map pins to view product details • Drag to explore
          </p>
        </div>
      </div>
    </div>
  );
}
