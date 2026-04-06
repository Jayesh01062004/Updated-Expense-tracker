Expense Tracker App

A role-based expense management application built using React and Redux Toolkit, featuring dynamic filtering, modals, and data visualization.

🚀 Features
➕ Add, edit, and delete expenses
👤 Role-based access (Admin / Viewer)
🔍 Category-based filtering
📊 Expense visualization using charts
💾 Persistent state using localStorage
🧠 Centralized state management using Redux Toolkit
🎯 Clean UI with reusable components
⚡ Fully responsive and interactive

Tech Stack
Frontend: React.js
State Management: Redux Toolkit
Styling: CSS
Charts: Recharts (or your chart library)
Storage: localStorage

State Management Approach

This application uses Redux Toolkit to manage global state:

🔹 Managed States:
Transactions (Expenses)
Filters (Category)
User Role (Admin / Viewer)
🔹 Why Redux?
Eliminates prop drilling
Provides a single source of truth
Makes state predictable and scalable

Setup Instructions
1️⃣ Clone the repository
git clone <your-repo-link>
cd expense-tracker

nstall dependencies
npm install

3️⃣ Run the development server
npm run dev

Open in browser
http://localhost:5173

How It Works
🔹 Adding Expense
Click "Add Expense"
Fill details in modal
Data is stored in Redux and persisted in localStorage

🔹 Editing Expense
Click Edit
Modal opens with pre-filled data
Update and save → Redux updates state

Deleting Expense
Click Delete
Confirmation modal appears
On confirm → expense removed from Redux store

🔹 Filtering Expenses
Select a category
Redux filter updates globally
Table updates automatically

Role-Based Access
Role	Permissions
Admin	Add, Edit, Delete
Viewer	Read-only

Data Visualization
Pie/Bar charts display expense distribution
Data is dynamically derived from Redux store
Updates instantly when expenses change

💾 Persistence
Expenses are stored in localStorage
Data remains after page reload

Key Concepts Used
React Hooks (useState, useEffect)
Redux Toolkit (createSlice, configureStore)
Selectors for derived state
Controlled components (forms)
Conditional rendering
Component-based architecture

Known Issues / Limitations
No backend integration (data stored locally)
No authentication system
Basic validation only

Future Improvements
🔐 Authentication system
🌐 Backend API integration
📅 Date-based filtering
📤 Export to CSV/PDF
🎨 UI improvements & animations

Author

Jayesh
Frontend Developer | React & Redux Enthusiast

📌 Notes

This project demonstrates:

Clean Redux architecture
Role-based UI control
Scalable state management
Real-world UI patterns (modals, tables, filters)