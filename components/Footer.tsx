
import React from 'react';
import { Twitter, Linkedin, Facebook, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center">
                 <span className="font-brand text-2xl text-white">AD</span>
               </div>
            </div>
            <p className="text-gray-500 text-lg leading-relaxed max-w-xs">
              Design amazing digital experiences that create more happy in the world.
            </p>
          </div>

          <div>
            <h4 className="text-gray-400 font-bold mb-6 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-rose-500 hover:text-rose-600 font-medium transition-colors">Home</Link></li>
              <li><Link to="/dishes" className="text-gray-600 hover:text-rose-500 font-medium flex items-center gap-2 transition-colors">Products <span className="px-2 py-0.5 bg-rose-100 text-rose-500 text-[10px] rounded-full">New</span></Link></li>
              <li><Link to="/" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">About</Link></li>
              <li><Link to="/" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Contact</Link></li>
              <li><Link to="/" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">FAQ</Link></li>
              <li><Link to="/" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Releases</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-400 font-bold mb-6 text-sm uppercase tracking-wider">Social</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Twitter</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Facebook</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">GitHub</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">AngelList</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Dribbble</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-400 font-bold mb-6 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Terms</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Privacy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Cookies</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Licenses</a></li>
              <li><a href="#" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Settings</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col items-center gap-6">
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-rose-500 transition-all hover:scale-110 active:scale-90"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-rose-500 transition-all hover:scale-110 active:scale-90"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-rose-500 transition-all hover:scale-110 active:scale-90"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-rose-500 transition-all hover:scale-110 active:scale-90"><Github className="w-5 h-5" /></a>
          </div>
          <p className="text-gray-500 text-sm text-center">© 2024 American Diner. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
