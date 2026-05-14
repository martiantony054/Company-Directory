


import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { ViewSortControls } from './ViewSortControls.jsx';

export const Navbar = ({ total, viewMode, setViewMode, sortField, sortOrder, onSortChange, onMenuClick }) => {
  return (
    <header className="h-16 md:h-20 border-b border-slate-200 bg-white flex items-center justify-between px-4 md:px-10 flex-shrink-0">
      <div className="flex items-center gap-3">
        {/* Hamburger — only on mobile */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded hover:bg-slate-100 text-slate-500 transition-colors"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>

        <div>
          <h2 className="text-base md:text-xl font-bold text-slate-900 tracking-tight">
            Company Directory
          </h2>
         
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <ViewSortControls
          viewMode={viewMode}
          setViewMode={setViewMode}
          sortField={sortField}
          sortOrder={sortOrder}
          onSortChange={onSortChange}
        />
      </div>
    </header>
  );
};