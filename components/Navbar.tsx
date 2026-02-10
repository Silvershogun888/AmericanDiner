
import React from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="font-brand text-3xl text-rose-500 hover:text-rose-600 transition-colors">
              American Diner
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className="text-gray-900 hover:text-rose-500 px-3 py-2 text-sm font-medium transition-colors">Home</Link>
              <Link to="/dishes" className="text-gray-600 hover:text-rose-500 px-3 py-2 text-sm font-medium transition-colors">Products</Link>
              <Link to="/" className="text-gray-600 hover:text-rose-500 px-3 py-2 text-sm font-medium transition-colors">About</Link>
              <Link to="/" className="text-gray-600 hover:text-rose-500 px-3 py-2 text-sm font-medium transition-colors">Contact</Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="md:hidden p-2 text-gray-400 hover:text-rose-500 transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
