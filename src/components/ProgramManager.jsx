import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addProgram, updateProgram, deleteProgram, addModule, addSubject } from '../store/slices/programSlice';
import { Plus, Edit, Trash2, BookOpen, FileText } from 'lucide-react';

const ProgramManager = () => {
  const { programs, modules, subjects } = useSelector(state => state.programs);
  const { permissions, assignedProducts } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  
  const [showProgramForm, setShowProgramForm] = useState(false);
  const [showModuleForm, setShowModuleForm] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  
  const [programForm, setProgramForm] = useState({
    name: '',
    description: '',
    productId: '',
    numberOfModules: 1,
    modules: []
  });

  const [moduleForm, setModuleForm] = useState({
    name: '',
    subjects: []
  });

  const handleProgramSubmit = (e) => {
    e.preventDefault();
    const programData = {
      ...programForm,
      id: editingProgram ? editingProgram.id : Date.now(),
      createdAt: editingProgram ? editingProgram.createdAt : new Date().toISOString()
    };

    if (editingProgram) {
      dispatch(updateProgram(programData));
    } else {
      dispatch(addProgram(programData));
    }

    setProgramForm({ name: '', description: '', productId: '', numberOfModules: 1, modules: [] });
    setEditingProgram(null);
    setShowProgramForm(false);
  };

  const handleModuleSubmit = (e) => {
    e.preventDefault();
    const moduleData = {
      ...moduleForm,
      id: Date.now(),
      programId: selectedProgram.id,
      sessions: [
        'peptalk', 'core_pie', 'standard_practice', 'lesson_learnt',
        'drill', 'sci_math', 'curiosity_seeker', 'tech_diary'
      ]
    };

    dispatch(addModule(moduleData));
    setModuleForm({ name: '', subjects: [] });
    setShowModuleForm(false);
  };

  const addSubjectToModule = () => {
    const subjectName = prompt('Enter subject name:');
    if (subjectName) {
      setModuleForm({
        ...moduleForm,
        subjects: [...moduleForm.subjects, { name: subjectName, id: Date.now() }]
      });
    }
  };

  const canCreate = permissions.programs?.create;
  const canUpdate = permissions.programs?.update;
  const canDelete = permissions.programs?.delete;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Programs</h2>
        {canCreate && (
          <button
            onClick={() => setShowProgramForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Program
          </button>
        )}
      </div>

      {showProgramForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {editingProgram ? 'Edit Program' : 'Add New Program'}
          </h3>
          <form onSubmit={handleProgramSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Program Name</label>
              <input
                type="text"
                required
                value={programForm.name}
                onChange={(e) => setProgramForm({...programForm, name: e.target.value})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                value={programForm.description}
                onChange={(e) => setProgramForm({...programForm, description: e.target.value})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Number of Modules</label>
              <input
                type="number"
                min="1"
                value={programForm.numberOfModules}
                onChange={(e) => setProgramForm({...programForm, numberOfModules: parseInt(e.target.value)})}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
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
                  setShowProgramForm(false);
                  setEditingProgram(null);
                  setProgramForm({ name: '', description: '', productId: '', numberOfModules: 1, modules: [] });
                }}
                className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Programs List */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Programs</h3>
          </div>
          <ul className="divide-y divide-gray-200">
            {programs.map((program) => (
              <li key={program.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-md font-medium text-gray-900">{program.name}</h4>
                    <p className="text-sm text-gray-500">{program.description}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Modules: {program.numberOfModules}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedProgram(program)}
                      className="p-2 text-blue-600 hover:text-blue-900"
                      title="Manage Modules"
                    >
                      <BookOpen className="h-4 w-4" />
                    </button>
                    {canUpdate && (
                      <button
                        onClick={() => {
                          setEditingProgram(program);
                          setProgramForm({
                            name: program.name,
                            description: program.description,
                            productId: program.productId || '',
                            numberOfModules: program.numberOfModules,
                            modules: program.modules || []
                          });
                          setShowProgramForm(true);
                        }}
                        className="p-2 text-indigo-600 hover:text-indigo-900"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    )}
                    {canDelete && (
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this program?')) {
                            dispatch(deleteProgram(program.id));
                          }
                        }}
                        className="p-2 text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {programs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No programs found.</p>
            </div>
          )}
        </div>

        {/* Modules Management */}
        {selectedProgram && (
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">
                Modules - {selectedProgram.name}
              </h3>
              {canCreate && (
                <button
                  onClick={() => setShowModuleForm(true)}
                  className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700"
                >
                  <Plus className="mr-1 h-3 w-3" />
                  Add Module
                </button>
              )}
            </div>

            {showModuleForm && (
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <form onSubmit={handleModuleSubmit} className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Module Name</label>
                    <input
                      type="text"
                      required
                      value={moduleForm.name}
                      onChange={(e) => setModuleForm({...moduleForm, name: e.target.value})}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <label className="block text-sm font-medium text-gray-700">Subjects</label>
                      <button
                        type="button"
                        onClick={addSubjectToModule}
                        className="text-xs text-indigo-600 hover:text-indigo-900"
                      >
                        Add Subject
                      </button>
                    </div>
                    <div className="mt-1 space-y-1">
                      {moduleForm.subjects.map((subject, index) => (
                        <div key={subject.id} className="text-sm text-gray-600">
                          {index + 1}. {subject.name}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      type="submit"
                      className="px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-indigo-600 hover:bg-indigo-700"
                    >
                      Create Module
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowModuleForm(false);
                        setModuleForm({ name: '', subjects: [] });
                      }}
                      className="px-3 py-1 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <ul className="divide-y divide-gray-200">
              {modules.filter(m => m.programId === selectedProgram.id).map((module) => (
                <li key={module.id} className="px-6 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h5 className="text-sm font-medium text-gray-900">{module.name}</h5>
                      <p className="text-xs text-gray-500">
                        Subjects: {module.subjects?.length || 0} | Sessions: 8
                      </p>
                    </div>
                    <FileText className="h-4 w-4 text-gray-400" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgramManager;