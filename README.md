# Global Companies Directory

A responsive React application to browse, filter, search, and sort companies operating in India — built with JavaScript, Vite, Tailwind CSS, and Framer Motion.

---

## Features

- **Search** — find companies by name using first-letter matching (`startsWith`)
- **Filter** — by industry, region, and company size
- **Sort** — by name, founding year, or industry in ascending/descending order
- **Grid / List view** — toggle between card grid and table list
- **Pagination** — 8 companies per page
- **Responsive** — mobile sidebar with slide-in drawer and overlay
- **Live logos** — powered by Google's favicon service

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool and dev server |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |

---

## Project Structure

```
src/
├── Components/
│   ├── CompanyCard.jsx       # Grid and list card UI
│   ├── FilterBar.jsx         # Sidebar filters (search, industry, region, size)
│   ├── Navbar.jsx            # Top header with sort controls and hamburger menu
│   ├── Footer.jsx            # Bottom footer bar
│   ├── Pagination.jsx        # Page navigation
│   └── ViewSortControls.jsx  # Grid/list toggle and sort selector
├── Data/
│   └── companydata.js        # 40 companies dataset
├── Services/
│   └── service.js            # Filter, search, sort, and pagination logic
├── App.jsx                   # Root component — state and layout
├── main.jsx                  # React entry point
└── index.css                 # Global styles
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/global-companies-directory.git

# Navigate into the project
cd global-companies-directory

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

---

## Key Design Decisions


**1. `startsWith` for search**
Typing `"T"` returns only companies whose names begin with T — not every company that has a "t" somewhere in its description.

```js
filtered = filtered.filter((c) => c.name.toLowerCase().startsWith(search));
```

---

## Dataset

40 companies across 3 size tiers:

| Size | Count | Examples |
|---|---|---|
| Enterprise | 25 | TCS, Infosys, Google, Microsoft, IBM |
| Medium | 8 | Razorpay, CRED, Groww, Meesho, Nykaa |
| Small | 7 | Zepto, Darwinbox, Sarvam AI, Healthifyme |

Industries covered: Technology, Software, Fintech, E-commerce, Consulting, Semiconductors, Networking, Healthcare, Education, Conglomerate

---

## License

MIT