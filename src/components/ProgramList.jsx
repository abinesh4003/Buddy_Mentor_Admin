import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { addProgram, updateProgram, deleteProgram } from '../store/slices/programSlice';
import { Plus, Edit, Trash2, ChevronRight, ArrowLeft, BookOpen } from 'lucide-react';
import { ROLES } from '../store/slices/authSlice';

const ProgramList = () => {
  const { productId } = useParams();
  const { programs } = useSelector(state => state.programs);
  const { products } = useSelector(state => state.products);
  const { permissions, role, assignedPrograms } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  
  const [showForm, setShowForm] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    numberOfModules: 1,
    assignedAdmins: {
      courseFP: '',
      accountFP: '',
      marketingFP: '',
      mentorFP: '',
      techFP: ''
    }
  });

  const currentProduct = products.find(p => p.id === parseInt(productId));
  
  // Filter programs based on role
  const getVisiblePrograms = () => {
    const productPrograms = programs.filter(p => p.productId === parseInt(productId));
    
    if (role === ROLES.PRODUCT_MANAGER || role === ROLES.SUPER_ADMIN) {
      return productPrograms; // See all programs in the product
    }
    
    // FP admins see only assigned programs
    return productPrograms.filter(p => assignedPrograms.includes(p.id));
  };

  const visiblePrograms = getVisiblePrograms();

  const fpAdmins = [
    { id: 'courseFP', name: 'Course FP', options: ['John Doe', 'Jane Smith'] },
    { id: 'accountFP', name: 'Account FP', options: ['Mike Johnson', 'Sarah Wilson'] },
    { id: 'marketingFP', name: 'Marketing FP', options: ['Tom Brown', 'Lisa Davis'] },
    { id: 'mentorFP', name: 'Mentor FP', options: ['Chris Lee', 'Amy Chen'] },
    { id: 'techFP', name: 'Tech FP', options: ['David Kim', 'Emma Taylor'] }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const programData = {
      ...formData,
      id: editingProgram ? editingProgram.id : Date.now(),
      productId: parseInt(productId),
      createdAt: editingProgram ? editingProgram.createdAt : new Date().toISOString()
    };

    if (editingProgram) {
      dispatch(updateProgram(programData));
    } else {
      dispatch(addProgram(programData));
    }

    setFormData({ 
      name: '', 
      description: '', 
      numberOfModules: 1,
      assignedAdmins: {
        courseFP: '',
        accountFP: '',
        marketingFP: '',
        mentorFP: '',
        techFP: ''
      }
    });
    setEditingProgram(null);
    setShowForm(false);
  };

  const handleEdit = (program) => {
    setEditingProgram(program);
    setFormData({
      name: program.name,
      description: program.description,
      numberOfModules: program.numberOfModules,
      assignedAdmins: program.assignedAdmins || {
        courseFP: '',
        accountFP: '',
        marketingFP: '',
        mentorFP: '',
        techFP: ''
      }
    });
    setShowForm(true);
  };

  const handleDelete = (programId) => {
    if (window.confirm('Are you sure you want to delete this program?')) {
      dispatch(deleteProgram(programId));
    }
  };

  const canCreate = permissions.programs?.create;
  const canUpdate = permissions.programs?.update;
  const canDelete = permissions.programs?.delete;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          to="/dashboard/products"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Products
        </Link>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Programs - {currentProduct?.name}
          </h2>
          <p className="text-gray-600">Manage programs for this product</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Program
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {editingProgram ? 'Edit Program' : 'Add New Program'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Program Name</label>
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
              <label className="block text-sm font-medium text-gray-700">Number of Modules</label>
              <input
                type="number"
                min="1"
                value={formData.numberOfModules}
                onChange={(e) => setFormData({...formData, numberOfModules: parseInt(e.target.value)})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            
            {/* FP Admin Assignments */}
            <div className="space-y-4">
              <h4 className="text-md font-medium text-gray-900">Assign FP Admins</h4>
              {fpAdmins.map((admin) => (
                <div key={admin.id}>
                  <label className="block text-sm font-medium text-gray-700">{admin.name}</label>
                  <select
                    value={formData.assignedAdmins[admin.id]}
                    onChange={(e) => setFormData({
                      ...formData,
                      assignedAdmins: {
                        ...formData.assignedAdmins,
                        [admin.id]: e.target.value
                      }
                    })}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">Select {admin.name}</option>
                    {admin.options.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                {editingProgram ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingProgram(null);
                  setFormData({ 
                    name: '', 
                    description: '', 
                    numberOfModules: 1,
                    assignedAdmins: {
                      courseFP: '',
                      accountFP: '',
                      marketingFP: '',
                      mentorFP: '',
                      techFP: ''
                    }
                  });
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
        {visiblePrograms.map((program) => (
          <div key={program.id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">{program.name}</h3>
                <div className="flex space-x-2">
                  {canUpdate && (
                    <button
                      onClick={() => handleEdit(program)}
                      className="p-2 text-indigo-600 hover:text-indigo-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(program.id)}
                      className="p-2 text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">{program.description}</p>
              
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <BookOpen className="mr-1 h-4 w-4" />
                Modules: {program.numberOfModules}
              </div>
              
              {program.assignedAdmins && (
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-700 mb-2">Assigned Admins:</p>
                  <div className="space-y-1">
                    {Object.entries(program.assignedAdmins).map(([role, admin]) => 
                      admin && (
                        <p key={role} className="text-xs text-gray-600">
                          {role.replace('FP', ' FP')}: {admin}
                        </p>
                      )
                    )}
                  </div>
                </div>
              )}
              
              <Link
                to={`/dashboard/programs/${program.id}/modules`}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200 w-full justify-center"
              >
                View Modules
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {visiblePrograms.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No programs available for this product.</p>
        </div>
      )}
    </div>
  );
};

export default ProgramList;