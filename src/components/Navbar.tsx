import React from 'react';
import { LogOut, User } from 'lucide-react';
import { Link, useRouter } from './Router';

interface NavbarProps {
  user: string | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const { currentPath, navigate } = useRouter();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-amber-900 to-amber-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shadow-md">
              <span className="text-amber-900 font-bold text-2xl">☕</span>
            </div>
            <span className="ml-3 text-white font-bold text-xl">CoffeePro</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link
                  to="/products"
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    currentPath === '/products'
                      ? 'bg-amber-600 text-white'
                      : 'text-amber-100 hover:bg-amber-800'
                  }`}
                >
                  Products
                </Link>
                <div className="flex items-center bg-amber-800 px-4 py-2 rounded-lg">
                  <User className="w-4 h-4 text-amber-100 mr-2" />
                  <span className="text-amber-100 font-medium">{user}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition shadow-md"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-white text-amber-900 px-6 py-2 rounded-lg font-medium hover:bg-amber-50 transition shadow-md"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-amber-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-amber-500 transition shadow-md"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};