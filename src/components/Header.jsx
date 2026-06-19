import React from 'react';
import { ArrowLeft } from 'lucide-react';

const Header = ({ title, rightText, onBack }) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-100">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-1 -ml-1 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-800" />
        </button>
        <h1 className="text-[19px] font-bold text-gray-900 tracking-tight">{title}</h1>
      </div>
      {rightText && (
        <button className="text-[#00baf2] text-sm font-semibold hover:text-blue-500 transition-colors">
          {rightText}
        </button>
      )}
    </div>
  );
};

export default Header;
