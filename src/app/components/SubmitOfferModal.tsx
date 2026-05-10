import { useState } from 'react';
import { X, Send } from 'lucide-react';

interface SubmitOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  request: any;
}

export function SubmitOfferModal({ isOpen, onClose, request }: SubmitOfferModalProps) {
  const [formData, setFormData] = useState({
    price: '',
    quantity: '',
    deliveryTime: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Offer submitted:', formData);
    alert('Offer submitted successfully!');
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isOpen || !request) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Send className="h-5 w-5 text-green-600" />
            <h2 className="text-xl text-gray-900 dark:text-white">Submit Offer</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Request Summary */}
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <h3 className="text-sm text-gray-900 dark:text-white mb-2">Request Details</h3>
            <p className="text-lg text-gray-900 dark:text-white mb-1">{request.productName}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{request.businessName}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Quantity: </span>
                <span className="text-gray-900 dark:text-white">{request.quantity} units</span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Budget: </span>
                <span className="text-gray-900 dark:text-white">{request.budget}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="price" className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                  Your Price Quote *
                </label>
                <input
                  type="text"
                  id="price"
                  name="price"
                  required
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="$0.00"
                />
              </div>

              <div>
                <label htmlFor="quantity" className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                  Available Quantity *
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  required
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label htmlFor="deliveryTime" className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                Estimated Delivery Time *
              </label>
              <input
                type="text"
                id="deliveryTime"
                name="deliveryTime"
                required
                value={formData.deliveryTime}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., 2-3 weeks"
              />
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                Additional Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Any additional information..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Submit Offer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
