
import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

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
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-rose-500 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 absolute w-full left-0 top-20 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-gray-900 hover:text-rose-500 block px-3 py-2 rounded-md text-base font-medium transition-colors w-full text-center"
            >
              Home
            </Link>
            <Link
              to="/dishes"
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-rose-500 block px-3 py-2 rounded-md text-base font-medium transition-colors w-full text-center"
            >
              Products
            </Link>
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-rose-500 block px-3 py-2 rounded-md text-base font-medium transition-colors w-full text-center"
            >
              About
            </Link>
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-rose-500 block px-3 py-2 rounded-md text-base font-medium transition-colors w-full text-center"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
