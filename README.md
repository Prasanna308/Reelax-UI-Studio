# Reelax - Premium Figma Analytics Dashboard

A pixel-perfect, fully functional, and highly responsive modern web application translating high-fidelity Figma user interface design tokens into a modular React JS application.

---

## 🚀 Key Features

1. **State-Driven Views (Interactive Tabs)**:
   - **Overview Tab**: Custom Key Performance Indicator (KPI) metrics showing dynamic value growth, smart opportunity recommendations, and a responsive vector-based SVG area/spline chart featuring custom gradients and hover states.
   - **Analytics Tab**: Deep performance reviews featuring a visual SVG donut chart (gateway distribution) and custom SLA operation progress bars.
   - **History Tab**: Highly interactive transactions ledger supporting:
     - Real-time client/ID/category text search.
     - Interactive status filters (All, Completed, Pending, Failed).
     - Full client-side paginator.
     - **Inspect Panel Drawer**: Click on any transaction to open a sliding right-hand drawer detailing payments metadata, profiles, and timeline logs.

2. **Figma Design Tokens Integration**:
   - Precise color palette (`brand` sky-blue and professional `slate` tones).
   - Figma typography configurations (loads Google Fonts `Inter` for interface copy and `Poppins` for display headings).
   - Figma boundary border radiuses: `figma-sm` (4px), `figma-md` (8px), `figma-lg` (16px).

3. **Fully Responsive Layout**:
   - Double-column desktop grids.
   - Collapsible mobile sidebar utilizing an elegant overlay and responsive slide-in panels.

---

## 🛠️ Tech Stack & Toolchain

- **Core Framework**: React 19.x (Components, Hooks, State)
- **Bundler & Dev Server**: Vite (Fast HMR compilation)
- **Styling Utility**: Tailwind CSS v3.x (Utility-first styling matching Figma design rules)
- **Vector Icons**: Lucide React (`lucide-react`)
- **Typography Source**: Google Fonts Web Services

---

## 📂 Project Directory Structure

```text
nxtwave/
├── package.json               # System dependencies and build tasks
├── tailwind.config.js         # Design token extensions (colors, radiuses, fonts)
├── postcss.config.js          # Tailwind compilation directives
├── index.html                 # Entry wrapper & Font integrations
├── src/
│   ├── assets/                # Logos and vector placeholders
│   │   ├── logo.svg
│   │   └── avatar.svg
│   ├── components/
│   │   ├── common/            # Globally reusable widgets
│   │   │   ├── Button.jsx     
│   │   │   ├── Badge.jsx      
│   │   │   └── SearchBar.jsx  
│   │   ├── layout/            # Core wrapper shells
│   │   │   ├── Header.jsx     
│   │   │   ├── Sidebar.jsx    
│   │   │   └── LayoutWrapper.jsx 
│   │   └── dashboard/         # Dashboard-specific views
│   │       ├── AnalyticsCard.jsx (Figma Card representation)
│   │       ├── TabSwitcher.jsx   (Figma Tab controller)
│   │       ├── DataTable.jsx     (Interactive history matrix)
│   │       ├── OverviewTab.jsx   
│   │       └── AnalyticsTab.jsx  
│   ├── App.jsx                # Core application state router
│   ├── index.css              # Global custom scrollbars and layer utilities
│   └── main.jsx               # Entry compiler mount
```

---

## ⚙️ Running Locally

Follow these quick commands to spin up the local development environment:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Once initialized, visit the application at: **[http://localhost:5173/](http://localhost:5173/)**

### 3. Compile Production Bundle
```bash
npm run build
```
This builds and checks syntax compilation, generating highly compressed static assets in `/dist`.

---

## 📐 Design Strategy & Rationale

- **SVG Data Visualization**: By using pure SVG graphics for line curves and donut charts, we avoid bulky external charting frameworks. This ensures 100% responsive resizing, lightweight asset sizes, zero bundle collisions, and precise synchronization with Tailwind CSS gradients.
- **Component Isolation**: Reusable components such as `Button`, `Badge`, and `SearchBar` are modularized so they can be dropped into any dashboard component seamlessly.
- **Micro-Animations**: Features smooth scale transformations on `AnalyticsCard` hover states, sliding details drawers, and clean color shifts on button interactions.
