import type { Project } from '../types';

// His write-up (2026-12-20); its dates from his resume. The store's number left out.
export const stockflow: Project = {
  id: 'stockflow',
  name: 'StockFlow',
  kind: 'Inventory platform',
  shape: 'wide',
  role: 'Founder & full-stack developer',
  dates: 'Aug – Oct 2026',
  badge: { text: 'In development' },
  status: 'In active development',
  facts: ['Preparing for deployment', '313 automated tests passing'],
  // His screenshots (2026-12-20), the ones that say most about it first.
  display: 'stage',
  accent: '230 32 46',
  cover: ['01-dashboard', '02-products', '04-inventory'],
  pictures: [
    { file: '01-dashboard', title: 'Dashboard', line: 'The store at a glance: products, pending reviews and recent activity, with search, barcode scanning and the everyday jobs one click away.' },
    { file: '02-products', title: 'Product catalog', line: 'All 123 products with their pictures and UPCs, searchable by name or the last four digits.' },
    { file: '03-find-product', title: 'Find a product', line: 'Type four digits from a UPC and the product it belongs to comes straight up.' },
    { file: '04-inventory', title: 'Inventory', line: 'Stock in one table, filtered by type, by brand or by anything running below a number you set.' },
    { file: '05-ebo-list', title: 'Empty Box Program list', line: 'The reference catalog for the program: every product employees may come across, with its brand, type and UPC.' },
    { file: '06-product-management', title: 'Product management', line: 'Managers add, edit or deactivate any product in the catalog.' },
    { file: '07-admin', title: 'Admin', line: 'Pending stock reviews first, then inventory set one product at a time or all at once from a CSV.' },
    { file: '08-activity', title: 'Activity log', line: 'An audit trail of stock, reviews, products and users, filtered by date or by who did it.' },
    { file: '09-reports', title: 'Reports', line: 'Where units removed, units restocked and stock accuracy build up as inventory moves.' },
    { file: '11-sign-in', title: 'Sign in', line: 'One way in for employees and managers, each with an ID of their own.' },
    // Last, so it stands beside the Dashboard on the stage: the sign-in page is empty at its edges.
    { file: '10-locations', title: 'Locations', line: 'Aisles and shelves, so inventory can be organized by where it sits.' },
  ],
  objective:
    'Develop a centralized inventory platform that digitizes the Empty Box Program (EBO) and simplifies back-room inventory for retail employees and managers, with product lookup, stock removal workflows, admin controls and an auditable record of every change.',
  problem: [
    'Spreadsheet-based inventory makes it hard to keep counts accurate, see what changed and know who removed what.',
    'Manual processes make it harder for managers to review discrepancies and keep a reliable history.',
  ],
  solution: [
    'Employees find products and record stock removals.',
    'Managers set up and adjust inventory, review discrepancies and manage the catalog.',
    'Every change is recorded as a transaction, never a silently overwritten quantity.',
    'Admin actions and review decisions are kept in an activity and audit history.',
  ],
  motivation: [
    {
      title: 'Solving a problem I saw at work',
      line: 'In a retail back room I knew well, I saw how product lookup and inventory tracking could work better, and wanted to build the system that did it.',
    },
    {
      title: 'One system, not scattered spreadsheets',
      line: 'Replacing fragmented, spreadsheet-dependent workflows with one central, digital place.',
    },
    {
      title: 'Clear accountability',
      line: 'Making it clear who removed what from back-room inventory, and when.',
    },
    {
      title: 'Software for real operations',
      line: 'Exploring how full-stack software can solve practical operational problems in an environment I knew.',
    },
  ],
  features: [
    {
      name: 'Product catalog & barcode lookup',
      icon: 'search',
      points: [
        '123 products across 13 categories',
        'Full UPC barcode lookup and a four-digit UPC search',
        'Search by name, brand and product type',
        'A detail page for every product, with its inventory',
      ],
    },
    {
      name: 'Inventory management',
      icon: 'database',
      points: [
        'Real-time quantity tracking',
        'Initial setup and manual stock adjustments',
        'CSV inventory imports',
        'An immutable transaction history, with strict quantity filters',
      ],
    },
    {
      name: 'Empty Box Program workflow',
      icon: 'workflow',
      points: [
        'Employee-confirmed stock removal',
        'A separate manager and customer removal workflow',
        'A stock review opened automatically when a removal isn’t confirmed',
        'Managers review and resolve pending discrepancies',
      ],
    },
    {
      name: 'Role-based access control',
      icon: 'users',
      points: [
        'Separate Manager and Employee experiences',
        'Manager-only administration',
        'Product, category, inventory and user management',
        'Authorization enforced on the backend',
      ],
    },
    {
      name: 'Activity, audit & reporting',
      icon: 'doc',
      points: [
        'One feed of inventory transactions, stock reviews and admin events',
        'A history of product, category and user changes',
        'Filtering and pagination',
        'Reports built from actual database records',
      ],
    },
  ],
  next: [
    'Production hosting and a custom domain',
    'Stronger sign-in protection, with rate limiting',
    'Physical count reconciliation',
    'Approved MMS data exchange',
    'Product image uploads',
    'Deeper reporting and analytics',
    'Multi-store inventory',
  ],
  stack: [
    { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'NestJS', 'TypeScript', 'REST API'] },
    { group: 'Data & auth', items: ['PostgreSQL', 'Supabase', 'Supabase Auth', 'Prisma ORM', 'JWT / JWKS verification'] },
    { group: 'Tooling', items: ['Git & GitHub', 'VS Code', 'Claude Code', 'Jest', 'Playwright'] },
  ],
  process: [
    {
      step: 'Architecture & foundation',
      points: [
        'Separate frontend and backend apps',
        'Relational models for products, categories, users, stores, inventory, transactions and stock reviews',
        'Supabase sign-in and backend authorization',
      ],
    },
    {
      step: 'Core functionality',
      points: [
        'Product catalog APIs and UPC lookup',
        'Inventory setup, adjustments and CSV imports',
        'Employee stock removal and manager review',
      ],
    },
    {
      step: 'Administration & auditability',
      points: [
        'Manager-controlled products, categories, inventory and users',
        'One activity system built on the authoritative database records',
        'Filtering, pagination and reporting',
      ],
    },
    {
      step: 'Testing & validation',
      points: [
        'Automated tests written throughout',
        'Sign-in, permissions and inventory changes tested against the real Supabase database',
        'Regression testing across the whole app',
      ],
    },
  ],
  // Written from his write-up (2026-12-20), as Progresso's were at his ask.
  learned: [
    {
      title: 'Record changes, don’t overwrite them',
      line: 'Keeping every inventory change as a transaction made the history trustworthy and turned accountability into something you can look up.',
    },
    {
      title: 'Enforce roles on the server',
      line: 'Hiding a button isn’t security: manager-only actions are checked by the backend on every request.',
    },
    {
      title: 'Foundation first',
      line: 'Building the database and backend before the screens meant every workflow sat on rules that were already tested.',
    },
    {
      title: 'Test against the real thing',
      line: 'Testing sign-in, permissions and inventory changes against the real Supabase database, 313 tests in all, made each new phase safe to build on.',
    },
  ],
};
