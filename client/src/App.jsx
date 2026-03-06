import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Users from "./pages/Users";
import Trash from "./pages/Trash";
import TaskDetails from "./pages/TaskDetails";

import { Toaster } from "sonner";
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";

function Layout() {
  const user = true; // change later when you implement authentication
  const location = useLocation();

  return user ? (
    <div className="w-full h-screen flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <div className="w-1/5 h-screen bg-white sticky top-0 hidden md:block">
        {/* Sidebar Component Later */}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Navbar Component Later */}
        <div className="p-4 2xl:px-10">
          <Outlet />
        </div>
      </div>

    </div>
  ) : (
    <Navigate to="/log-in" state={{ from: location }} replace />
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="w-full min-h-screen bg-[#f3f4f6]">

      <Routes>

        {/* Protected Routes */}
        <Route element={<Layout />}>

          <Route path="/" element={<Navigate to="/dashboard" />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/tasks" element={<Tasks />} />

          <Route path="/completed/:status" element={<Tasks />} />

          <Route path="/in-progress/:status" element={<Tasks />} />

          <Route path="/todo/:status" element={<Tasks />} />

          <Route path="/users" element={<Users />} />

          <Route path="/trashed" element={<Trash />} />

          <Route path="/task/:id" element={<TaskDetails />} />

        </Route>

        {/* Public Route */}
        <Route path="/log-in" element={<Login />} />

        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/dashboard" />} />

      </Routes>

      <Toaster richColors />

    </main>
  );
}

export default App;