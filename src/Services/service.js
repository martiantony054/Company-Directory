import { companydata } from "../Data/companydata";

export const getCompanies = async (filters, sortField, sortOrder, page, limit = 8) => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  let filtered = [...companydata];

  // Search — now includes location
  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().startsWith(search) 
    );
  }

  if (filters.industry && filters.industry !== 'All') {
    filtered = filtered.filter((c) => c.industry === filters.industry);
  }

  if (filters.location && filters.location !== 'All') {
    filtered = filtered.filter((c) => c.location.includes(filters.location));
  }

  if (filters.size && filters.size !== 'All') {
    filtered = filtered.filter((c) => c.size === filters.size);
  }

  // Sort — guard both values before calling toLowerCase
  filtered.sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return { data, total };
};