import React from "react";
import { Search, X } from "lucide-react";

const INDUSTRIES = [
  "All",
  "Technology",
  "Finance",
  "Healthcare",
  "Retail",
  "Manufacturing",
  "Energy",
  "Transportation",
  "Education",
  "Software",
  "Consulting",
  "E-commerce",
  "Fintech",
  "Semiconductors",
  "Networking",
  "Conglomerate",
];
const SIZES = ["All", "Small", "Medium", "Large", "Enterprise"];
const LOCATIONS = [
  "All",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Noida",
  "Pune",
  "USA",
  "UK",
  "Germany",
  "France",
  "Ireland",
];

export const FilterBar = ({ filters, onClose, onFilterChange }) => {
  const handleChange = (e) => {
    onFilterChange({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => {
    onFilterChange({
      search: "",
      industry: "All",
      location: "All",
      size: "All",
    });
  };

  return (
    <aside className="w-72 border-r border-slate-200 bg-white flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 flex items-center justify-center rounded-sm flex-shrink-0">
            <div className="w-4 h-4 border-2 border-white rotate-45"></div>
          </div>
          <h1 className="font-bold text-slate-800 tracking-tight text-xl">
                        Company Directory

          </h1>
        </div>

        {/* Close button — mobile only */}
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded hover:bg-slate-100 text-slate-400 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 flex-grow overflow-y-auto space-y-8">
        <section>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="search-input"
              type="text"
              name="search"
              value={filters.search}
              onChange={handleChange}
              placeholder="Search company..."
              className="w-full bg-slate-100 border-none rounded-md py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 placeholder-slate-400 transition-all"
            />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Industry
          </h3>
          <div className="space-y-1 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
            {INDUSTRIES.map((industry) => (
              <label
                key={industry}
                className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer hover:bg-slate-50 p-1.5 rounded transition-colors"
              >
                <input
                  type="radio"
                  name="industry"
                  value={industry}
                  checked={filters.industry === industry}
                  onChange={handleChange}
                  className="w-4 h-4 rounded-full text-indigo-600 border-slate-300 focus:ring-indigo-500"
                />
                <span
                  className={
                    filters.industry === industry
                      ? "font-semibold text-slate-900"
                      : ""
                  }
                >
                  {industry}
                </span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Region
          </h3>
          <select
            id="location-select"
            name="location"
            value={filters.location}
            onChange={handleChange}
            className="w-full bg-white border border-slate-200 rounded-md py-2 px-3 text-sm text-slate-600 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {LOCATIONS.map((location) => (
              <option key={location} value={location}>
                {location === "All" ? "All Regions" : location}
              </option>
            ))}
          </select>
        </section>

        <section>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Company Size
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onFilterChange({ ...filters, size })}
                className={`px-3 py-2 rounded text-xs font-semibold border transition-all ${
                  filters.size === size
                    ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="p-6 border-t border-slate-100 bg-white">
        <button
          onClick={handleReset}
          className="w-full text-slate-400 text-xs font-medium py-2 hover:text-slate-600 transition-colors"
        >
          Reset Defaults
        </button>
      </div>
    </aside>
  );
};
