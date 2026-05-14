import React from 'react';
import { ArrowUpDown } from 'lucide-react';

export const ViewSortControls = ({ viewMode, setViewMode, sortField, sortOrder, onSortChange }) => {
  const toggleSort = () => {
    onSortChange(sortField, sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="flex items-center gap-2 md:gap-6">
      {/* View toggle */}
      <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 p-1 rounded-md">
        <button
          onClick={() => setViewMode('grid')}
          className={`px-2 md:px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all ${
            viewMode === 'grid' ? 'bg-white shadow-sm border border-slate-200 text-slate-900' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Grid
        </button>
        <button
          onClick={() => setViewMode('list')}
          className={`px-2 md:px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all ${
            viewMode === 'list' ? 'bg-white shadow-sm border border-slate-200 text-slate-900' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          List
        </button>
      </div>

      {/* Sort controls */}
      <div className="flex items-center gap-2 pr-2 md:pr-4 border-r border-slate-200">
        <span className="hidden md:block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sort:</span>
        <select
          value={sortField}
          onChange={(e) => onSortChange(e.target.value, sortOrder)}
          className="text-xs font-bold bg-transparent border-none focus:ring-0 cursor-pointer text-slate-900 uppercase tracking-widest"
        >
          <option value="name">Name</option>
          <option value="founded">Year</option>
          <option value="industry">Ind.</option>
        </select>
        <button
          onClick={toggleSort}
          className="p-1.5 hover:bg-slate-100 rounded transition-colors text-slate-400 hover:text-slate-900"
        >
          <ArrowUpDown className={`w-3.5 h-3.5 transition-transform duration-300 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
};