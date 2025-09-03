import React from 'react';
import Link from 'next/link';
import { Search, User } from 'lucide-react';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  return (
    <header className={`bg-gray-50 border-b border-gray-300 px-6 py-3 ${className}`}>
      <div className="flex items-center justify-between max-w-full mx-auto">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <span className="text-4xl font-bold text-purple-600 italic mr-1">H</span>
            <span className="text-xl font-semibold text-black">exa Planner</span>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="flex items-center space-x-12">
          <Link 
            href="/location" 
            className="text-gray-800 hover:text-purple-600 font-medium text-base transition-colors duration-200"
          >
            Địa điểm
          </Link>
          <Link 
            href="/premium" 
            className="text-gray-800 hover:text-purple-600 font-medium text-base transition-colors duration-200"
          >
            Premium
          </Link>
          <Link 
            href="/group" 
            className="text-gray-800 hover:text-purple-600 font-medium text-base transition-colors duration-200"
          >
            Nhóm
          </Link>
          <Link 
            href="/itinerary" 
            className="text-gray-800 hover:text-purple-600 font-medium text-base transition-colors duration-200"
          >
            Tạo lịch trình
          </Link>
          <Link 
            href="/history" 
            className="text-gray-800 hover:text-purple-600 font-medium text-base transition-colors duration-200"
          >
            Lịch sử
          </Link>
        </nav>

        {/* Search and User Section */}
        <div className="flex items-center space-x-6">
          {/* Search Box */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-purple-400" />
            </div>
            <input
              type="text"
              placeholder="Tìm kiếm"
              className="block w-72 pl-10 pr-4 py-2 border border-gray-300 rounded-full bg-purple-50 text-sm placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
            />
          </div>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <div className="flex flex-col items-end">
              <span className="text-sm font-medium text-gray-800">Back</span>
              <span className="text-xs text-gray-500">Sinh viên</span>
            </div>
            <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors duration-200">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;