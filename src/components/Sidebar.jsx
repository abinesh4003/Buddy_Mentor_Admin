import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout, ROLES } from '../store/slices/authSlice';
import { useDispatch } from 'react-redux';
import { 
  Package, 
  LogOut,
  Home
} from 'lucide-react';

const Sidebar = () => {
  const { role, permissions } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const canAccessProducts = permissions.products?.read || permissions.products?.create;

  return (
    <div className="flex flex-col w-64 bg-gray-800">
      <div className="flex items-center h-16 px-4 bg-gray-900">
        <h1 className="text-white text-lg font-semibold">Learning Admin</h1>
      </div>
      
      <nav className="flex-1 px-2 py-4 space-y-1">
        <Link
          to="/dashboard"
          className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          <Home className="mr-3 h-5 w-5" />
          Dashboard
        </Link>

        {canAccessProducts && (
          <Link
            to="/dashboard/products"
            className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white"
          >
            <Package className="mr-3 h-5 w-5" />
            Products
          </Link>
        )}
      </nav>

      <div className="flex-shrink-0 px-2 py-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="group flex items-center w-full px-2 py-2 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;