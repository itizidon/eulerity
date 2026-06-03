This was for a technical

# 🐾 Pet Gallery App

A responsive React + TypeScript gallery application that fetches and displays pets from an API. Users can browse, search, sort, select multiple pets, and estimate download sizes. Built as a front-end engineering exercise focusing on state management, performance, and UI design.

---

## 🚀 Features

### 🖼️ Pet Gallery
- Fetches pets from external API:
https://eulerity-hackathon.appspot.com/pets
- Responsive grid layout:
- 1 column (mobile)
- 2 columns (tablet)
- 4 columns (desktop)

### 🔍 Search & Filtering
- Search pets by title or description
- Real-time filtering

### ↕️ Sorting
- Sort by:
- Name A → Z
- Name Z → A
- Date (Newest First)
- Date (Oldest First)

### ✅ Selection System
- Select / deselect individual pets
- Select all visible pets
- Clear selection
- Persistent selection across navigation

### 📦 Download Features
- Tracks selected items
- Estimates total download size
- Supports bulk download workflow (UI-ready)

### ♾️ Infinite Scroll
- Loads more pets as user scrolls
- IntersectionObserver-based implementation

### 🧭 Routing
- `/pets` → gallery view
- `/pets/:id` → pet detail view
- `/about` → about page

---

## 🧠 State Management

Global state is handled via React Context + useReducer:

- Selected pets
- Selection toggling
- Select all / clear selection
- Estimated download size tracking

Context ensures:
- State persists across routes
- No prop drilling
- Centralized selection logic

---

## ⚙️ Tech Stack

- React
- TypeScript
- React Router DOM
- Styled Components
- Context API + useReducer
- IntersectionObserver (infinite scroll)
- Fetch API

---

## 🧩 Project Structure
src/
│
├── components/
│ ├── Gallery/
│ ├── PetCard/
│ ├── InfiniteScroll/
│
├── context/
│ └── SelectionContext.tsx
│
├── hooks/
│ ├── getPets.ts
│ ├── usePaginate.ts
│
├── pages/
│ ├── PetsPage.tsx
│ ├── PetDetailsPage.tsx
│ ├── AboutPage.tsx
│
├── layout/
│ └── AppLayout.tsx
│
├── routes.ts
└── main.tsx


How to run
# install dependencies
npm install

# start dev server
npm run dev
