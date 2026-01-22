import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { addModule, updateModule, deleteModule } from '../store/slices/programSlice';
import { Plus, Edit, Trash2, ChevronRight, ArrowLeft, FileText } from 'lucide-react';

const ModuleList = () => {
  const { programId } = useParams();
  const { modules, programs } = useSelector(state => state.programs);
  const { permissions } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  
  const [showForm, setShowForm] = useState(false);
  const [editingModule, setEditingModule] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    numberOfChapters: 1
  });

  const currentProgram = programs.find(p => p.id === parseInt(programId));
  const programModules = modules.filter(m => m.programId === parseInt(programId));

  const handleSubmit = (e) => {
    e.preventDefault();
    const moduleData = {
      ...formData,
      id: editingModule ? editingModule.id : Date.now(),
      programId: parseInt(programId),
      createdAt: editingModule ? editingModule.createdAt : new Date().toISOString()
    };

    if (editingModule) {
      dispatch(updateModule(moduleData));
    } else {
      dispatch(addModule(moduleData));
    }

    setFormData({ name: '', description: '', numberOfChapters: 1 });
    setEditingModule(null);
    setShowForm(false);
  };

  const handleEdit = (module) => {
    setEditingModule(module);
    setFormData({
      name: module.name,
      description: module.description,
      numberOfChapters: module.numberOfChapters || 1
    });
    setShowForm(true);
  };

  const handleDelete = (moduleId) => {
    if (window.confirm('Are you sure you want to delete this module?')) {
      dispatch(deleteModule(moduleId));
    }
  };

  const canCreate = permissions.modules?.create;
  const canUpdate = permissions.modules?.update;
  const canDelete = permissions.modules?.delete;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          to={`/dashboard/products/${currentProgram?.productId}/programs`}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Programs
        </Link>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Modules - {currentProgram?.name}
          </h2>
          <p className="text-gray-600">Manage modules for this program</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Module
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {editingModule ? 'Edit Module' : 'Add New Module'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Module Name</label>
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
              <label className="block text-sm font-medium text-gray-700">Number of Chapters</label>
              <input
                type="number"
                min="1"
                value={formData.numberOfChapters}
                onChange={(e) => setFormData({...formData, numberOfChapters: parseInt(e.target.value)})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                {editingModule ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingModule(null);
                  setFormData({ name: '', description: '', numberOfChapters: 1 });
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
        {programModules.map((module) => (
          <div key={module.id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">{module.name}</h3>
                <div className="flex space-x-2">
                  {canUpdate && (
                    <button
                      onClick={() => handleEdit(module)}
                      className="p-2 text-indigo-600 hover:text-indigo-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(module.id)}
                      className="p-2 text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">{module.description}</p>
              
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <FileText className="mr-1 h-4 w-4" />
                Chapters: {module.numberOfChapters || 1}
              </div>
              
              <Link
                to={`/dashboard/modules/${module.id}/chapters`}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200 w-full justify-center"
              >
                View Chapters
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {programModules.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No modules found for this program. Create your first module to get started.</p>
        </div>
      )}
    </div>
  );
};

export default ModuleList;