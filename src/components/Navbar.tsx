import { Link, useLocation } from 'react-router-dom';
import { Brain, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext'; // Import our updated context hook

export default function Navbar() {
  // 1. Get the 'token' and 'logout' function from our new context
  const { token, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-blue-500 font-semibold' : 'text-gray-700 hover:text-blue-500';
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold text-gray-900">MindScan</span>
          </Link>

          <div className="flex items-center space-x-6">
            {!token && (
    <Link to="/" className={`${isActive('/')} transition-colors`}>
      Home
    </Link>
  )}

            {/* 2. Check if the 'token' exists */}
            {token ? (
              // If logged IN
              <>
                <Link to="/dashboard" className={`${isActive('/dashboard')} transition-colors`}>
                  Dashboard
                </Link>
                <Link to="/assessment" className={`${isActive('/assessment')} transition-colors`}>
                  Assessment
                </Link>
                <Link to="/appointments" className={`${isActive('/appointments')} transition-colors`}>
                  Appointments
                </Link>
                <Link to="/feedback" className={`${isActive('/feedback')} transition-colors`}>
                  Feedback
                </Link>
                <button
                  onClick={logout} // Use the logout function from context
                  className="flex items-center space-x-1 text-gray-700 hover:text-blue-500 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              // If logged OUT
              <>
                <Link to="/login" className={`${isActive('/login')} transition-colors`}>
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}