import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { addSession, updateSession, deleteSession } from '../store/slices/programSlice';
import { SESSIONS, PERMISSIONS } from '../store/slices/authSlice';
import { ArrowLeft, Edit, Save, Lock, Upload, FileText, Video, File, Trash2, Download } from 'lucide-react';

const SessionEditor = () => {
  const { chapterId } = useParams();
  const { sessions, subjects, modules, programs } = useSelector(state => state.programs);
  const { permissions, role } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  
  const [selectedSession, setSelectedSession] = useState(SESSIONS.PEPTALK);
  const [editingSession, setEditingSession] = useState(null);
  const [sessionContent, setSessionContent] = useState({});

  const currentChapter = subjects.find(s => s.id === parseInt(chapterId));
  const currentModule = modules.find(m => m.id === currentChapter?.moduleId);
  const currentProgram = programs.find(p => p.id === currentModule?.programId);
  
  const chapterSessions = sessions.filter(s => s.chapterId === parseInt(chapterId));

  const sessionTypes = [
    { key: SESSIONS.PEPTALK, name: 'Pep Talk', description: 'Motivational content', contentTypes: ['video', 'pdf', 'description'] },
    { key: SESSIONS.CORE_PIE, name: 'Core Pie', description: 'Core learning content', contentTypes: ['video', 'pdf', 'doc', 'description'] },
    { key: SESSIONS.STANDARD_PRACTICE, name: 'Standard Practice', description: 'Practice exercises', contentTypes: ['pdf', 'doc', 'description'] },
    { key: SESSIONS.LESSON_LEARNT, name: 'Lesson Learnt', description: 'Key takeaways', contentTypes: ['video', 'description'] },
    { key: SESSIONS.DRILL, name: 'Drill', description: 'Skill building', contentTypes: ['pdf', 'doc', 'description'] },
    { key: SESSIONS.SCI_MATH, name: 'Science & Math', description: 'STEM content', contentTypes: ['video', 'pdf', 'doc', 'description'] },
    { key: SESSIONS.CURIOSITY_SEEKER, name: 'Curiosity Seeker', description: 'Exploration activities', contentTypes: ['video', 'pdf', 'description'] },
    { key: SESSIONS.TECH_DIARY, name: 'Tech Diary', description: 'Technology learning', contentTypes: ['video', 'pdf', 'doc', 'description'] }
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

  const getSessionContent = (sessionType) => {
    const session = chapterSessions.find(s => s.type === sessionType);
    return session || { 
      type: sessionType, 
      title: '', 
      description: '', 
      videos: [], 
      pdfs: [], 
      documents: [], 
      chapterId: parseInt(chapterId) 
    };
  };

  const handleSaveSession = () => {
    const session = getSessionContent(selectedSession);
    const content = sessionContent[selectedSession] || session;
    
    const sessionData = {
      ...content,
      id: session.id || Date.now(),
      chapterId: parseInt(chapterId),
      type: selectedSession,
      updatedAt: new Date().toISOString()
    };

    if (session.id) {
      dispatch(updateSession(sessionData));
    } else {
      dispatch(addSession(sessionData));
    }

    setEditingSession(null);
    setSessionContent({});
  };

  const handleContentChange = (field, value) => {
    setSessionContent({
      ...sessionContent,
      [selectedSession]: {
        ...getSessionContent(selectedSession),
        ...sessionContent[selectedSession],
        [field]: value
      }
    });
  };

  const handleFileUpload = (type, event) => {
    const files = Array.from(event.target.files);
    const currentData = sessionContent[selectedSession] || getSessionContent(selectedSession);
    const existingFiles = currentData[type] || [];
    
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file)
    }));

    handleContentChange(type, [...existingFiles, ...newFiles]);
  };

  const removeFile = (type, fileId) => {
    const currentData = sessionContent[selectedSession] || getSessionContent(selectedSession);
    const files = currentData[type] || [];
    handleContentChange(type, files.filter(f => f.id !== fileId));
  };

  const getAccessBadge = (sessionType) => {
    if (!canAccess(sessionType)) {
      return <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">No Access</span>;
    }
    
    if (canPerform(sessionType, PERMISSIONS.CREATE)) {
      return <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Full Access</span>;
    }
    
    if (canPerform(sessionType, PERMISSIONS.READ)) {
      return <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">View Only</span>;
    }
    
    return <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">Limited</span>;
  };

  const currentSessionData = sessionContent[selectedSession] || getSessionContent(selectedSession);
  const isEditing = editingSession === selectedSession;
  const canEdit = canPerform(selectedSession, PERMISSIONS.CREATE) || canPerform(selectedSession, PERMISSIONS.UPDATE);
  const canView = canAccess(selectedSession);
  const currentSessionType = sessionTypes.find(s => s.key === selectedSession);

  const FileUploadSection = ({ type, label, icon: Icon, accept }) => {
    const files = currentSessionData[type] || [];
    
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700 flex items-center">
            <Icon className="mr-2 h-4 w-4" />
            {label}
          </label>
          {isEditing && (
            <label className="cursor-pointer inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
              <Upload className="mr-1 h-3 w-3" />
              Upload
              <input
                type="file"
                multiple
                accept={accept}
                onChange={(e) => handleFileUpload(type, e)}
                className="hidden"
              />
            </label>
          )}
        </div>
        
        <div className="space-y-2">
          {files.map((file) => (
            <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div className="flex items-center space-x-3">
                <Icon className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-1 text-blue-600 hover:text-blue-900">
                  <Download className="h-4 w-4" />
                </button>
                {isEditing && (
                  <button 
                    onClick={() => removeFile(type, file.id)}
                    className="p-1 text-red-600 hover:text-red-900"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {files.length === 0 && (
            <p className="text-sm text-gray-500 italic">No {label.toLowerCase()} uploaded</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          to={`/dashboard/modules/${currentModule?.id}/chapters`}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Chapters
        </Link>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Session Editor - {currentChapter?.name}
        </h2>
        <p className="text-gray-600">
          Program: {currentProgram?.name} → Module: {currentModule?.name}
        </p>
      </div>

      {/* Session Type Selector */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Session Types</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sessionTypes.map((sessionType) => {
            const hasAccess = canAccess(sessionType.key);
            return (
              <button
                key={sessionType.key}
                onClick={() => hasAccess && setSelectedSession(sessionType.key)}
                disabled={!hasAccess}
                className={`
                  p-4 rounded-lg border-2 text-left transition-all
                  ${selectedSession === sessionType.key
                    ? 'border-indigo-500 bg-indigo-50'
                    : hasAccess
                    ? 'border-gray-200 hover:border-gray-300'
                    : 'border-gray-100 bg-gray-50 cursor-not-allowed'
                  }
                `}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`font-medium ${hasAccess ? 'text-gray-900' : 'text-gray-400'}`}>
                    {sessionType.name}
                  </h4>
                  {!hasAccess && <Lock className="h-4 w-4 text-gray-400" />}
                </div>
                <p className={`text-sm ${hasAccess ? 'text-gray-600' : 'text-gray-400'}`}>
                  {sessionType.description}
                </p>
                <div className="mt-2">
                  {getAccessBadge(sessionType.key)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Session Content Editor */}
      {canView ? (
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">
              {currentSessionType?.name} Content
            </h3>
            <div className="flex space-x-2">
              {canEdit && !isEditing && (
                <button
                  onClick={() => setEditingSession(selectedSession)}
                  className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded text-indigo-600 bg-indigo-100 hover:bg-indigo-200"
                >
                  <Edit className="mr-1 h-4 w-4" />
                  Edit
                </button>
              )}
              {isEditing && (
                <button
                  onClick={handleSaveSession}
                  className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded text-white bg-green-600 hover:bg-green-700"
                >
                  <Save className="mr-1 h-4 w-4" />
                  Save
                </button>
              )}
            </div>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Session Title</label>
              {isEditing ? (
                <input
                  type="text"
                  value={currentSessionData.title || ''}
                  onChange={(e) => handleContentChange('title', e.target.value)}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter session title..."
                />
              ) : (
                <p className="text-gray-900 bg-gray-50 p-3 rounded-md">
                  {currentSessionData.title || 'No title set'}
                </p>
              )}
            </div>
            
            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              {isEditing ? (
                <textarea
                  value={currentSessionData.description || ''}
                  onChange={(e) => handleContentChange('description', e.target.value)}
                  rows={4}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter session description..."
                />
              ) : (
                <div className="text-gray-900 bg-gray-50 p-4 rounded-md min-h-[100px] whitespace-pre-wrap">
                  {currentSessionData.description || 'No description available'}
                </div>
              )}
            </div>

            {/* Content Type Sections */}
            {currentSessionType?.contentTypes.includes('video') && (
              <FileUploadSection 
                type="videos" 
                label="Videos" 
                icon={Video} 
                accept="video/*"
              />
            )}

            {currentSessionType?.contentTypes.includes('pdf') && (
              <FileUploadSection 
                type="pdfs" 
                label="PDF Files" 
                icon={FileText} 
                accept=".pdf"
              />
            )}

            {currentSessionType?.contentTypes.includes('doc') && (
              <FileUploadSection 
                type="documents" 
                label="Documents" 
                icon={File} 
                accept=".doc,.docx,.txt,.rtf"
              />
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <Lock className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Access Denied</h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have permission to access {currentSessionType?.name} sessions.
          </p>
        </div>
      )}
    </div>
  );
};

export default SessionEditor;