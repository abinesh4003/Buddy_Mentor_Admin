import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { addSubject, updateSubject, deleteSubject } from '../store/slices/programSlice';
import { Plus, Edit, Trash2, ChevronRight, ArrowLeft, BookOpen } from 'lucide-react';

const ChapterList = () => {
  const { moduleId } = useParams();
  const { subjects, modules, programs } = useSelector(state => state.programs);
  const { permissions } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  
  const [showForm, setShowForm] = useState(false);
  const [editingChapter, setEditingChapter] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const currentModule = modules.find(m => m.id === parseInt(moduleId));
  const currentProgram = programs.find(p => p.id === currentModule?.programId);
  const moduleChapters = subjects.filter(s => s.moduleId === parseInt(moduleId));

  const handleSubmit = (e) => {
    e.preventDefault();
    const chapterData = {
      ...formData,
      id: editingChapter ? editingChapter.id : Date.now(),
      moduleId: parseInt(moduleId),
      createdAt: editingChapter ? editingChapter.createdAt : new Date().toISOString()
    };

    if (editingChapter) {
      dispatch(updateSubject(chapterData));
    } else {
      dispatch(addSubject(chapterData));
    }

    setFormData({ name: '', description: '' });
    setEditingChapter(null);
    setShowForm(false);
  };

  const handleEdit = (chapter) => {
    setEditingChapter(chapter);
    setFormData({
      name: chapter.name,
      description: chapter.description || ''
    });
    setShowForm(true);
  };

  const handleDelete = (chapterId) => {
    if (window.confirm('Are you sure you want to delete this chapter?')) {
      dispatch(deleteSubject(chapterId));
    }
  };

  const canCreate = permissions.chapters?.create;
  const canUpdate = permissions.chapters?.update;
  const canDelete = permissions.chapters?.delete;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          to={`/dashboard/programs/${currentProgram?.id}/modules`}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Modules
        </Link>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Chapters - {currentModule?.name}
          </h2>
          <p className="text-gray-600">Manage chapters (subjects) for this module</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Chapter
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {editingChapter ? 'Edit Chapter' : 'Add New Chapter'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Chapter Name</label>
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
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                {editingChapter ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingChapter(null);
                  setFormData({ name: '', description: '' });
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
        {moduleChapters.map((chapter) => (
          <div key={chapter.id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">{chapter.name}</h3>
                <div className="flex space-x-2">
                  {canUpdate && (
                    <button
                      onClick={() => handleEdit(chapter)}
                      className="p-2 text-indigo-600 hover:text-indigo-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(chapter.id)}
                      className="p-2 text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">{chapter.description}</p>
              
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <BookOpen className="mr-1 h-4 w-4" />
                8 Sessions Available
              </div>
              
              <Link
                to={`/dashboard/chapters/${chapter.id}/sessions`}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200 w-full justify-center"
              >
                Manage Sessions
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {moduleChapters.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No chapters found for this module. Create your first chapter to get started.</p>
        </div>
      )}
    </div>
  );
};

export default ChapterList;