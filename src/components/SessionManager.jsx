import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addSession, updateSession, deleteSession } from '../store/slices/programSlice';
import { SESSIONS, PERMISSIONS } from '../store/slices/authSlice';
import { Plus, Edit, Trash2, Eye, Lock } from 'lucide-react';

const SessionManager = () => {
  const { sessions } = useSelector(state => state.programs);
  const { permissions, role } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  
  const [selectedSession, setSelectedSession] = useState(SESSIONS.PEPTALK);
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    moduleId: '',
    subjectId: ''
  });

  const sessionTypes = [
    { key: SESSIONS.PEPTALK, name: 'Pep Talk', description: 'Motivational sessions' },
    { key: SESSIONS.CORE_PIE, name: 'Core Pie', description: 'Core learning modules' },
    { key: SESSIONS.STANDARD_PRACTICE, name: 'Standard Practice', description: 'Practice sessions' },
    { key: SESSIONS.LESSON_LEARNT, name: 'Lesson Learnt', description: 'Learning reflections' },
    { key: SESSIONS.DRILL, name: 'Drill', description: 'Skill building exercises' },
    { key: SESSIONS.SCI_MATH, name: 'Science & Math', description: 'STEM subjects' },
    { key: SESSIONS.CURIOSITY_SEEKER, name: 'Curiosity Seeker', description: 'Exploration activities' },
    { key: SESSIONS.TECH_DIARY, name: 'Tech Diary', description: 'Technology learning' }
  ];

  const getSessionPermissions = (sessionType) => {
    return permissions.sessions?.[sessionType] || {};
  };

  const canAccess = (sessionType) => {
    const sessionPerms = getSessionPermissions(sessionType);
    return Object.keys(sessionPerms).length > 0;
  };

  const canPerform = (sessionType, action) => {
    const sessionPerms = getSessionPermissions(sessionType);
    return sessionPerms[action] === true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const sessionData = {
      ...formData,
      id: editingSession ? editingSession.id : Date.now(),
      type: selectedSession,
      createdAt: editingSession ? editingSession.createdAt : new Date().toISOString()
    };

    if (editingSession) {
      dispatch(updateSession(sessionData));
    } else {
      dispatch(addSession(sessionData));
    }

    setFormData({ title: '', content: '', moduleId: '', subjectId: '' });
    setEditingSession(null);
    setShowForm(false);
  };

  const handleEdit = (session) => {
    setEditingSession(session);
    setFormData({
      title: session.title,
      content: session.content,
      moduleId: session.moduleId || '',
      subjectId: session.subjectId || ''
    });
    setShowForm(true);
  };

  const handleDelete = (sessionId) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      dispatch(deleteSession(sessionId));
    }
  };

  const getAccessBadge = (sessionType) => {
    const sessionPerms = getSessionPermissions(sessionType);
    const actions = Object.keys(sessionPerms).filter(key => sessionPerms[key]);
    
    if (actions.length === 0) {
      return <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">No Access</span>;
    }
    
    if (actions.includes(PERMISSIONS.CREATE)) {
      return <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Full Access</span>;
    }
    
    if (actions.includes(PERMISSIONS.READ)) {
      return <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">View Only</span>;
    }
    
    return <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">Limited</span>;
  };

  const filteredSessions = sessions.filter(session => session.type === selectedSession);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Session Management</h2>
        <div className="text-sm text-gray-500">
          Role: <span className="font-medium">{role?.replace('_', ' ').toUpperCase()}</span>
        </div>
      </div>

      {/* Session Type Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {sessionTypes.map((sessionType) => {
            const hasAccess = canAccess(sessionType.key);
            return (
              <button
                key={sessionType.key}
                onClick={() => hasAccess && setSelectedSession(sessionType.key)}
                disabled={!hasAccess}
                className={`
                  whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2
                  ${selectedSession === sessionType.key
                    ? 'border-indigo-500 text-indigo-600'
                    : hasAccess
                    ? 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    : 'border-transparent text-gray-300 cursor-not-allowed'
                  }
                `}
              >
                <span>{sessionType.name}</span>
                {!hasAccess && <Lock className="h-3 w-3" />}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Access Level Indicator */}
      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-blue-900">
              {sessionTypes.find(s => s.key === selectedSession)?.name} Access Level
            </h3>
            <p className="text-sm text-blue-700 mt-1">
              {sessionTypes.find(s => s.key === selectedSession)?.description}
            </p>
          </div>
          {getAccessBadge(selectedSession)}
        </div>
      </div>

      {canAccess(selectedSession) ? (
        <>
          {/* Action Bar */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">
              {sessionTypes.find(s => s.key === selectedSession)?.name} Sessions
            </h3>
            {canPerform(selectedSession, PERMISSIONS.CREATE) && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Session
              </button>
            )}
          </div>

          {/* Session Form */}
          {showForm && canPerform(selectedSession, PERMISSIONS.CREATE) && (
            <div className="bg-white shadow rounded-lg p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">
                {editingSession ? 'Edit Session' : 'Add New Session'}
              </h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Session Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Content</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Module</label>
                    <select
                      value={formData.moduleId}
                      onChange={(e) => setFormData({...formData, moduleId: e.target.value})}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="">Select Module</option>
                      <option value="mod1">Module 1</option>
                      <option value="mod2">Module 2</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Subject</label>
                    <select
                      value={formData.subjectId}
                      onChange={(e) => setFormData({...formData, subjectId: e.target.value})}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="">Select Subject</option>
                      <option value="sub1">Mathematics</option>
                      <option value="sub2">Science</option>
                    </select>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    {editingSession ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingSession(null);
                      setFormData({ title: '', content: '', moduleId: '', subjectId: '' });
                    }}
                    className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Sessions List */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {filteredSessions.map((session) => (
                <li key={session.id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-md font-medium text-gray-900">{session.title}</h4>
                      <p className="text-sm text-gray-500 mt-1">{session.content}</p>
                      <div className="mt-2 flex items-center text-xs text-gray-400">
                        <span>Module: {session.moduleId || 'Not assigned'}</span>
                        <span className="mx-2">•</span>
                        <span>Subject: {session.subjectId || 'Not assigned'}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {canPerform(selectedSession, PERMISSIONS.READ) && (
                        <button className="p-2 text-blue-600 hover:text-blue-900">
                          <Eye className="h-4 w-4" />
                        </button>
                      )}
                      {canPerform(selectedSession, PERMISSIONS.UPDATE) && (
                        <button
                          onClick={() => handleEdit(session)}
                          className="p-2 text-indigo-600 hover:text-indigo-900"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                      )}
                      {canPerform(selectedSession, PERMISSIONS.DELETE) && (
                        <button
                          onClick={() => handleDelete(session.id)}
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
            {filteredSessions.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No sessions found for this type.</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Lock className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Access Denied</h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have permission to access {sessionTypes.find(s => s.key === selectedSession)?.name} sessions.
          </p>
        </div>
      )}
    </div>
  );
};

export default SessionManager;