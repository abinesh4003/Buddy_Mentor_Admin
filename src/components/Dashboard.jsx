import React from 'react';
import { useSelector } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './Sidebar';
import ProductList from './ProductList';
import ProgramList from './ProgramList';
import ModuleList from './ModuleList';
import ChapterList from './ChapterList';
import SessionEditor from './SessionEditor';
import DashboardHome from './DashboardHome';

const Dashboard = () => {
  const { user, role } = useSelector(state => state.auth);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Learning Management System
              </h1>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">
                  Welcome, {user?.name}
                </span>
                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                  {role?.replace('_', ' ').toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/products/:productId/programs" element={<ProgramList />} />
              <Route path="/programs/:programId/modules" element={<ModuleList />} />
              <Route path="/modules/:moduleId/chapters" element={<ChapterList />} />
              <Route path="/chapters/:chapterId/sessions" element={<SessionEditor />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;