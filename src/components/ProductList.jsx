import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addProduct, updateProduct, deleteProduct } from '../store/slices/productSlice';
import { Plus, Edit, Trash2, ChevronRight, Users } from 'lucide-react';
import { ROLES } from '../store/slices/authSlice';

const ProductList = () => {
  const { products } = useSelector(state => state.products);
  const { permissions, role, assignedProducts } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    superAdminId: ''
  });

  // Filter products based on role
  const getVisibleProducts = () => {
    if (role === ROLES.PRODUCT_MANAGER) {
      return products; // See all products
    }
    if (role === ROLES.SUPER_ADMIN) {
      return products.filter(p => assignedProducts.includes(p.id)); // Only assigned products
    }
    // FP admins see products that contain their assigned programs
    const assignedPrograms = permissions.assignedPrograms || [];
    const { programs } = useSelector(state => state.programs);
    const relevantProductIds = programs
      .filter(prog => assignedPrograms.includes(prog.id))
      .map(prog => prog.productId);
    return products.filter(p => relevantProductIds.includes(p.id));
  };

  const visibleProducts = role === ROLES.PRODUCT_MANAGER ? products : getVisibleProducts();

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      ...formData,
      id: editingProduct ? editingProduct.id : Date.now(),
      createdAt: editingProduct ? editingProduct.createdAt : new Date().toISOString()
    };

    if (editingProduct) {
      dispatch(updateProduct(productData));
    } else {
      dispatch(addProduct(productData));
    }

    setFormData({ name: '', description: '', superAdminId: '' });
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      superAdminId: product.superAdminId || ''
    });
    setShowForm(true);
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(productId));
    }
  };

  const canCreate = permissions.products?.create;
  const canUpdate = permissions.products?.update;
  const canDelete = permissions.products?.delete;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Products</h2>
          <p className="text-gray-600">Manage your educational products</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Product Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Assign Super Admin</label>
              <select
                value={formData.superAdminId}
                onChange={(e) => setFormData({...formData, superAdminId: e.target.value})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select Super Admin</option>
                <option value="sa1">John Doe (Super Admin)</option>
                <option value="sa2">Jane Smith (Super Admin)</option>
              </select>
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                {editingProduct ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingProduct(null);
                  setFormData({ name: '', description: '', superAdminId: '' });
                }}
                className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProducts.map((product) => (
          <div key={product.id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">{product.name}</h3>
                <div className="flex space-x-2">
                  {canUpdate && (
                    <button
                      onClick={() => handleEdit(product)}
                      className="p-2 text-indigo-600 hover:text-indigo-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">{product.description}</p>
              
              {product.superAdminId && (
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Users className="mr-1 h-4 w-4" />
                  Super Admin: {product.superAdminId}
                </div>
              )}
              
              <Link
                to={`/dashboard/products/${product.id}/programs`}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200 w-full justify-center"
              >
                View Programs
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {visibleProducts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No products available for your role.</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;