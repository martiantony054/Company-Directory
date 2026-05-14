import React from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink, Calendar, Users } from "lucide-react";

export const CompanyCard = ({ company, viewMode = "grid" }) => {
  if (viewMode === "list") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="bg-white border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-all group flex items-center gap-6"
      >
        <div className="w-12 h-12 rounded bg-slate-100 border border-slate-200 flex-shrink-0 flex items-center justify-center font-bold text-xs text-slate-400 overflow-hidden">
          {company.logo ? (
            <img
              src={company.logo}
              alt=""
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            company.name.slice(0, 2).toUpperCase()
          )}
        </div>

        <div className="flex-grow grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-slate-800 truncate">
              {company.name}
            </h3>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {company.industry}
            </p>
          </div>

          <div className="md:col-span-3 hidden md:flex items-center gap-2 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-slate-300" />
            <span>{company.location}</span>
          </div>

          <div className="md:col-span-2 hidden md:flex items-center gap-2 text-xs text-slate-500">
            <Users className="w-3.5 h-3.5 text-slate-300" />
            <span>{company.size}</span>
          </div>

         

          <div className="md:col-span-1 flex justify-end">
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    );
  }
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all group flex flex-col h-full"
    >
      <div className="p-6 flex-grow">
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-slate-400 overflow-hidden">
            <img
              src={company.logo}
              alt={company.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest bg-slate-100 text-slate-500 border border-slate-200">
            {company.size}
          </span>
        </div>

        <div className="mb-4">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-1">
            {company.industry}
          </h4>
          <h3
            id={`company-name-${company.id}`}
            className="text-lg font-bold text-slate-900 leading-tight"
          >
            {company.name}
          </h3>
        </div>

        <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed mb-6">
          {company.description}
        </p>
      </div>

      <div className="mt-auto bg-slate-50 border-t border-slate-100 p-4 space-y-3">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
          <MapPin className="w-3.5 h-3.5 text-slate-300" />
          <span>{company.location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>Since {company.founded}</span>
          </div>
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded hover:bg-white border border-transparent hover:border-slate-200 text-slate-400 hover:text-indigo-600 transition-all shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default CompanyCard;
