# Employee Management Dashboard

A modern React.js application for managing employee records with authentication, CRUD operations, and advanced filtering capabilities.

## Tech Stack

- **React 19** - UI library
- **React Router v6** - Client-side routing
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool
- **LocalStorage** - Data persistence

## Features

- **Authentication** - Mock login with protected routes
- **Dashboard** - Stats overview (total, active, inactive employees)
- **Employee CRUD** - Add, edit, delete employees
- **Image Upload** - Profile image with preview
- **Search & Filter** - By name, gender, and status (combined filtering)
- **Status Toggle** - Active/inactive toggle switch
- **Print** - Print employee list functionality
- **Responsive** - Mobile-friendly design

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. Login with any email and password (min 4 characters)
2. View dashboard stats and employee list
3. Add/Edit/Delete employees using the action buttons
4. Use search and filters to find specific employees
5. Toggle employee status with the switch
6. Print the filtered employee list

## Project Structure

```
src/
├── components/
│   ├── dashboard/    # Stats cards
│   ├── employee/     # Employee table, form, filters
│   ├── layout/       # Header
│   └── ui/           # Reusable UI components
├── contexts/         # Auth & Employee state management
├── data/             # Mock data
└── pages/            # Login & Dashboard pages
```

## Design Decisions

- Context API for state management (lightweight, no external deps)
- LocalStorage for data persistence across sessions
- Reusable form component for add/edit operations
- Combined filtering for flexible search
- Modal-based forms for better UX
