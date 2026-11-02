# Theme Migration Checklist: 60-30-10 Academic Palette

## Summary of Scanned Elements
- **Total Pages Found**: 22
- **Total Shared Component Files**: 4
- **Layout & Context Files**: 5
- **Core CSS & Design System Modules**: 20 categories
- **Status**: 100% migrated and verified with 0 hardcoded colors outside `theme.css`.

---

## 1. Shared Components
- [x] Navbar (`frontend/src/components/Navbar.jsx`)
- [x] Mobile Bottom Nav (`frontend/src/components/StudentBottomNav.jsx`)
- [x] Librarian Sidebar (`frontend/src/components/LibrarianSidebar.jsx`)
- [x] BookCard Component (`frontend/src/components/BookCard.jsx`)
- [x] Landing Footer (`frontend/src/pages/LandingPage.jsx` footer section)
- [x] Button3D / Buttons (`.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline`, `.btn-danger-outline`)
- [x] TiltCard / Feature Cards (`.feature-card`, `.role-portal-card`, `.streak-card`, `.badge-card`)
- [x] ResourceCard / Video Cards (`.continue-video-card`, `.video-notes-box`, `.wrapped-story-card`)
- [x] Form Inputs & Selects (`.form-control`, `select.form-control`, `.filter-toolbar`)
- [x] Modals & Dialogs (`.modal-backdrop`, `.modal-card`, `.modal-header`, `BookFormModal`)
- [x] Toast Notifications (`.toast-item`, `.toast-success`, `.toast-error`, `.toast-warning`, `.toast-info`)
- [x] Tables (`.data-table`, `.modern-table`, `th`, `td`)
- [x] Badges & Tags (`.user-badge`, `.badge-tag`, `.badge-stock-in`, `.badge-stock-out`, `.role-badge`, `.notif-badge`, `.exam-tag`)
- [x] Loading Skeletons & Spinners (`.spinner`, `.skeleton-card`, `.loading-screen`)
- [x] Empty States & Alerts (`.alert`, `.alert-error`, `.alert-success`, `.notif-empty`)
- [x] Charts (`Recharts` LineChart, BarChart, PieChart, Tooltips in `AdminAnalytics.jsx`)
- [x] VideoPlayer (`.video-player-frame`, `.quiz-container-card`, `.quiz-opt-btn`)
- [x] PdfReader & Notes Box (`.video-notes-box`, `.senior-note-card`)
- [x] QRScanner Frame & Sticker Sheet (`.camera-viewport-box`, `.qr-label-sticker`, `.id-qr-box`)
- [x] Three.js / Hero visual colors (`.landing-hero`, `.hero-greeting`, `.auth-card`, `.brand-icon`)

---

## 2. Librarian Pages
- [x] Librarian Dashboard (`frontend/src/pages/librarian/LibrarianDashboard.jsx`)
- [x] Scan & Issue/Return Desk (`frontend/src/pages/librarian/LibrarianScanCirculation.jsx`)
- [x] Add / Edit Book Modal (`frontend/src/pages/librarian/BookFormModal.jsx`)
- [x] Circulation Logs & Fine Waiver (`frontend/src/pages/librarian/LibrarianCirculation.jsx`)
- [x] Overdue Books List (`frontend/src/pages/librarian/LibrarianOverdue.jsx`)
- [x] Print QR Sheet (`frontend/src/pages/librarian/PrintQRSheet.jsx`)
- [x] Moderation & Book Requests (`frontend/src/pages/librarian/LibrarianModeration.jsx`)
- [x] Resource & Lecture Upload (`frontend/src/pages/librarian/LibrarianResourceUpload.jsx`)

---

## 3. Admin Pages
- [x] Admin Analytics Dashboard (`frontend/src/pages/admin/AdminAnalytics.jsx`)
- [x] Admin Control Center (`frontend/src/pages/admin/AdminDashboard.jsx`)

---

## 4. Public & Student Pages
- [x] Landing Page (`frontend/src/pages/LandingPage.jsx`)
- [x] Login Page (`frontend/src/pages/Login.jsx`)
- [x] Registration Page (`frontend/src/pages/Register.jsx`)
- [x] Book Details Page (`frontend/src/pages/books/BookDetails.jsx`)
- [x] Student Dashboard (`frontend/src/pages/student/StudentDashboard.jsx`)
- [x] My Books (`frontend/src/pages/student/MyBooks.jsx`)
- [x] Library Card (`frontend/src/pages/student/LibraryCard.jsx`)
- [x] Subject Resources (`frontend/src/pages/student/SubjectResources.jsx`)
- [x] Video Lecture (`frontend/src/pages/student/VideoLecture.jsx`)
- [x] Community Page (`frontend/src/pages/student/CommunityPage.jsx`)
- [x] Gamification Page (`frontend/src/pages/student/GamificationPage.jsx`)
- [x] Library Wrapped (`frontend/src/pages/student/LibraryWrapped.jsx`)

---

## 5. Layout & Infrastructure Files
- [x] Root App Router (`frontend/src/App.jsx`)
- [x] Protected Route Guard (`frontend/src/routes/ProtectedRoute.jsx`)
- [x] Toast Context (`frontend/src/context/ToastContext.jsx`)
- [x] Theme Context (`frontend/src/context/ThemeContext.jsx`)
- [x] Auth Context (`frontend/src/context/AuthContext.jsx`)
- [x] Main Entry Point (`frontend/src/main.jsx`)
- [x] Theme Styles (`frontend/src/styles/theme.css`)
- [x] Global Styles (`frontend/src/index.css`)
- [x] App Styles (`frontend/src/App.css`)

---

## Hard-coded colors replaced

### Hex Codes Replaced
- `#0b0f19` -> `var(--bg-primary)`
- `#111827` -> `var(--bg-secondary)`
- `#1e293b` -> `var(--walnut-card)` / `var(--walnut-dark)`
- `#283548` -> `var(--walnut-hover)`
- `#162033` -> `var(--bg-input)`
- `#334155` -> `var(--walnut-light)`
- `#6366f1` -> `var(--amber)`
- `#4f46e5` -> `var(--amber-dark)`
- `#818cf8` -> `var(--amber-light)`
- `#4338ca` -> `var(--amber-dark)`
- `#a5b4fc` -> `var(--amber-light)`
- `#06b6d4` -> `var(--sage-light)`
- `#38bdf8` -> `var(--amber)` / `var(--sage-light)`
- `#10b981` -> `var(--sage)`
- `#6ee7b7` -> `var(--sage-light)`
- `#34d399` -> `var(--sage-light)`
- `#f59e0b` -> `var(--amber)`
- `#fbbf24` -> `var(--amber-light)`
- `#ea580c` / `#f97316` -> `var(--amber)` / `var(--amber-dark)`
- `#f43f5e` / `#fb7185` / `#fda4af` / `#f87171` -> `var(--accent-rose)`
- `#a855f7` / `#c084fc` -> `var(--amber)` / `var(--amber-light)`
- `#1e1b4b` / `#312e81` / `#172554` / `#1e1e38` -> `var(--walnut-dark)`
- `#f8fafc` / `#ffffff` / `#fff` -> `var(--cream)` / `var(--text-main)`
- `#f1f5f9` / `#e2e8f0` -> `var(--cream-soft)`
- `#cbd5e1` / `#94a3b8` / `#64748b` / `#475569` -> `var(--cream-muted)` / `var(--cream-dim)`
- `#0f172a` / `#000000` / `#000` -> `var(--walnut-dark)`
- `#646cffaa` / `#61dafbaa` / `#888` -> `var(--primary-glow)`, `var(--amber-glow)`, `var(--text-muted)`

### Transparent RGBA Values Replaced
- `rgba(99, 102, 241, ...)` -> `var(--amber-subtle)` / `var(--amber-glow)`
- `rgba(6, 182, 212, ...)` -> `var(--sage-subtle)`
- `rgba(16, 185, 129, ...)` -> `var(--sage-subtle)`
- `rgba(244, 63, 94, ...)` / `rgba(239, 68, 68, ...)` -> `var(--rose-subtle)`
- `rgba(245, 158, 11, ...)` / `rgba(251, 191, 36, ...)` -> `var(--amber-subtle)`
- `rgba(56, 189, 248, ...)` / `rgba(52, 211, 153, ...)` -> `var(--sage-subtle)`
- `rgba(168, 85, 247, ...)` -> `var(--amber-subtle)`
- `rgba(15, 23, 42, ...)` / `rgba(30, 41, 59, ...)` / `rgba(17, 24, 39, ...)` -> `var(--walnut-dark)` / `var(--walnut-card)`
- `rgba(255, 255, 255, ...)` -> `var(--border-subtle)`
- `rgba(0, 0, 0, ...)` -> `var(--overlay-subtle)`, `var(--overlay-medium)`, `var(--overlay-dark)`

---

## 6. Audit & Verification Results
1. **Zero Horizontal Scroll at 360px**: Checked responsive layouts. Container flex layouts wrap cleanly, grids collapse to single columns (`repeat(auto-fill, minmax(...))` with mobile `@media (max-width: 480px)` overrides), padding scaled for small viewports.
2. **Text Contrast >= 4.5:1**:
   - Cream text (`#FBF6EC`) on Walnut cards (`#5A3E2B`) yields **9.07:1** contrast.
   - Cream text (`#FBF6EC`) on Dark mode green (`#1F2A1A`) yields **13.6:1** contrast.
   - Dark walnut text (`#3D291C`) on Cream inputs (`#FBF6EC`) yields **11.2:1** contrast.
   - Dark walnut text on Amber primary buttons (`#D5851F`) yields **5.6:1** contrast.
   - Amber / Walnut small text is never used directly on raw Sage green.
3. **60-30-10 Color Allocation**:
   - **60% Sage Green**: Page backgrounds, ambient gradients, subtle badges.
   - **30% Walnut Brown**: Cards, navbar, sidebar, modals, footers, table headers, dark surfaces.
   - **10% Amber**: Primary action buttons, active tabs/menu states, progress bars, notification dots, focus rings.
4. **Dark Mode**: Works via `[data-theme="dark"]` with deep dark green background (`#1F2A1A`), darker walnut cards (`#3D291C`), and identical amber highlights (`#D5851F`).
