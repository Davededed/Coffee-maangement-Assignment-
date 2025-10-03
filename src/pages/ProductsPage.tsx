import React, { useState, useMemo } from 'react';
import { Eye, Edit2, Trash2, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { useProducts, useCategories, useUpdateProduct, useDeleteProduct } from '@/hooks/useProducts';
import { ProductModal } from '@/components/ProductModal';
import { UpdateProductModal } from '@/components/UpdateProductModal';
import { Product } from '@/types';

export const ProductsPage: React.FC = () => {
  const { data: products, isLoading, error } = useProducts();
  const { data: categories } = useCategories();
  const updateProductMutation = useUpdateProduct();
  const deleteProductMutation = useDeleteProduct();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [updateProduct, setUpdateProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleUpdate = (product: Product) => {
    const loadingToast = toast.loading('Updating product...');
    
    updateProductMutation.mutate(product, {
      onSuccess: (data) => {
        console.log('Product updated successfully:', data);
        toast.success(`Product "${product.title}" updated successfully!`, {
          id: loadingToast,
        });
        setUpdateProduct(null);
      },
      onError: (error) => {
        console.error('Error updating product:', error);
        toast.error('Error updating product: ' + error.message, {
          id: loadingToast,
        });
      }
    });
  };

  const handleDelete = (product: Product) => {
    if (window.confirm(`Are you sure you want to delete "${product.title}"?`)) {
      const loadingToast = toast.loading('Deleting product...');
      
      deleteProductMutation.mutate(product.id, {
        onSuccess: (data) => {
          console.log('Product deleted successfully:', data);
          toast.success(`Product "${product.title}" deleted successfully!`, {
            id: loadingToast,
          });
        },
        onError: (error) => {
          console.error('Error deleting product:', error);
          toast.error('Error deleting product: ' + error.message, {
            id: loadingToast,
          });
        }
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">☕</div>
          <p className="text-xl text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white">
        <div className="text-center text-red-600">
          <p className="text-xl">Error loading products: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Product Management</h1>
          <p className="text-gray-600">Manage and view all your coffee products</p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
              />
            </div>

            <div className="md:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="all">All Categories</option>
                {categories?.map(category => (
                  <option key={category} value={category} className="capitalize">
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredProducts.length} of {products?.length || 0} products
          </div>
        </div>

        {/* Responsive Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full table-fixed">
              <thead className="bg-amber-900 text-white">
                <tr>
                  <th className="w-[25%] px-6 py-4 text-left text-sm font-semibold">Product Title</th>
                  <th className="w-[10%] px-6 py-4 text-left text-sm font-semibold">Price</th>
                  <th className="w-[35%] px-6 py-4 text-left text-sm font-semibold">Description</th>
                  <th className="w-[15%] px-6 py-4 text-left text-sm font-semibold">Category</th>
                  <th className="w-[15%] px-6 py-4 text-center text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      No products found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-amber-50 transition">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900 truncate" title={product.title}>
                          {product.title}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-amber-900 font-semibold whitespace-nowrap">
                          ${product.price.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-600 truncate" title={product.description}>
                          {product.description}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-sm capitalize whitespace-nowrap">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => setViewProduct(product)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="View"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => setUpdateProduct(product)}
                            className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition"
                            title="Update"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Delete"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile/Tablet Card View */}
          <div className="lg:hidden">
            {filteredProducts.length === 0 ? (
              <div className="px-6 py-12 text-center text-gray-500">
                No products found
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="p-4 hover:bg-amber-50 transition">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1 pr-4">
                        <h3 className="font-semibold text-gray-900 mb-1">{product.title}</h3>
                        <p className="text-amber-900 font-bold text-lg">${product.price.toFixed(2)}</p>
                      </div>
                      <span className="inline-block px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs capitalize whitespace-nowrap">
                        {product.category}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setViewProduct(product)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition text-sm font-medium"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button
                        onClick={() => setUpdateProduct(product)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-amber-600 hover:bg-amber-50 rounded-lg transition text-sm font-medium"
                      >
                        <Edit2 className="w-4 h-4" />
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {viewProduct && (
        <ProductModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
        />
      )}

      {updateProduct && (
        <UpdateProductModal
          product={updateProduct}
          onClose={() => setUpdateProduct(null)}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
};