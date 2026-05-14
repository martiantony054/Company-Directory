import React from 'react'

export const Footer = () => {
  return (
    <footer className="h-12 border-t border-slate-200 bg-white flex items-center justify-between px-10 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">
      <span>© 2026 GLOBAL DIRECTORY SYSTEMS</span>
      <div className="flex gap-6">
        <span className="hover:text-slate-900 cursor-pointer">Privacy</span>
        <span className="hover:text-slate-900 cursor-pointer">Terms</span>
        <span className="hover:text-slate-900 cursor-pointer">API</span>
      </div>
    </footer>
  )
}
