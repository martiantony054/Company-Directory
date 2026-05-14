import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Plus, Loader2, AlertCircle } from "lucide-react";
import { FilterBar } from "./Components/FilterBar.jsx";
import { CompanyCard } from "./Components/CompanyCard.jsx";
import { ViewSortControls } from "./Components/ViewSortControls.jsx";
import { Pagination } from "./Components/Pagination.jsx";
import { Navbar } from "./Components/Navbar.jsx";
import { Footer } from "./Components/Footer.jsx";
import { getCompanies } from "./Services/service.js";

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    industry: "All",
    location: "All",
    size: "All",
  });
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getCompanies(
          filters,
          sortField,
          sortOrder,
          page,
          8,
        );
        setCompanies(result.data);
        setTotal(result.total);
      } catch (err) {
        setError("Failed to fetch companies. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, [filters, sortField, sortOrder, page]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filters]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      {/* Sidebar — hidden on mobile, slides in when open */}
      <div
        style={{ transform: sidebarOpen ? "translateX(0)" : "" }}
        className={`
        fixed lg:relative z-30 lg:z-auto h-full
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        <FilterBar
          filters={filters}
          onFilterChange={(f) => {
            setFilters(f);
            setSidebarOpen(false);
          }}
          totalCompanies={total}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col overflow-hidden">
        <Navbar
          total={total}
          viewMode={viewMode}
          setViewMode={setViewMode}
          sortField={sortField}
          sortOrder={sortOrder}
          onSortChange={(field, order) => {
            setSortField(field);
            setSortOrder(order);
          }}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Content Wrapper */}
        <div className="flex-grow overflow-y-auto p-8 custom-scrollbar">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">
                Syncing Directory...
              </p>
            </div>
          ) : error ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-center max-w-sm mx-auto">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-lg flex items-center justify-center shadow-inner">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Connection Failed
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 w-full py-2.5 bg-slate-900 text-white rounded font-bold text-xs uppercase tracking-widest transition-all hover:bg-black"
              >
                Retry Connection
              </button>
            </div>
          ) : companies.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-6 text-center max-w-sm mx-auto">
              <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-300">
                <Building2 className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  No results found
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  We couldn't find any organizations matching your current
                  criteria.
                </p>
              </div>
              <button
                onClick={() =>
                  setFilters({
                    search: "",
                    industry: "All",
                    location: "All",
                    size: "All",
                  })
                }
                className="text-indigo-600 font-bold text-xs uppercase tracking-widest hover:text-indigo-700"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto">
              <motion.div
                layout
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    : "flex flex-col gap-4"
                }
              >
                <AnimatePresence mode="popLayout">
                  {companies.map((company) => (
                    <CompanyCard
                      key={company.id}
                      company={company}
                      viewMode={viewMode}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              <Pagination
                currentPage={page}
                totalItems={total}
                itemsPerPage={8}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
        <Footer />
      </main>
    </div>
  );
}
