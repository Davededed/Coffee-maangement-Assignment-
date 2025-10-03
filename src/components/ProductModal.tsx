import React from 'react';
import { X } from 'lucide-react';
import { Product } from '@/types';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Product Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/2">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-contain"
                />
              </div>
            </div>

            <div className="md:w-1/2 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Product ID</label>
                <p className="text-lg text-gray-900">{product.id}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Title</label>
                <p className="text-lg text-gray-900 font-semibold">{product.title}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Price</label>
                <p className="text-2xl text-amber-900 font-bold">${product.price.toFixed(2)}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Category</label>
                <p className="text-lg text-gray-900 capitalize">{product.category}</p>
              </div>

              {product.rating && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Rating</label>
                  <p className="text-lg text-gray-900">
                    ⭐ {product.rating.rate} ({product.rating.count} reviews)
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6">
            <label className="text-sm font-medium text-gray-500">Description</label>
            <p className="text-gray-700 mt-2 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};