import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useNavigate,
} from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup"; // import Signup page
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Inventory from "./pages/Inventory";
import Production from "./pages/Production";
import Reports from "./pages/Reports";
import UserAccess from "./pages/UserAccess";
import "./App.css";

function Topbar({ toggleTheme, theme }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logging out...");
    navigate("/");
  };

  return (
    <header className="topbar">
      <input type="text" placeholder="Search..." />
      <div className="profile">
        <span>🔔</span>
        <span>💬</span>
        <button className="darkmode-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <img src="https://i.pravatar.cc/40" alt="user" className="avatar" />
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

function AppLayout({ toggleTheme, theme }) {
  return (
    <div className={`app ${theme}`}>
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">STALKMASTER</h2>
        <ul>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/orders" className={({ isActive }) => (isActive ? "active" : "")}>
              Orders
            </NavLink>
          </li>
          <li>
            <NavLink to="/inventory" className={({ isActive }) => (isActive ? "active" : "")}>
              Inventory
            </NavLink>
          </li>
          <li>
            <NavLink to="/production" className={({ isActive }) => (isActive ? "active" : "")}>
              Production
            </NavLink>
          </li>
          <li>
            <NavLink to="/reports" className={({ isActive }) => (isActive ? "active" : "")}>
              Reports
            </NavLink>
          </li>
          <li>
            <NavLink to="/user-access" className={({ isActive }) => (isActive ? "active" : "")}>
              User Access
            </NavLink>
          </li>
          <li>Support</li>
          <li>Setting</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main">
        <Topbar toggleTheme={toggleTheme} theme={theme} />
        <div className="page-content">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/production" element={<Production />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/user-access" element={<UserAccess />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> {/* Add Signup route */}
        <Route path="/*" element={<AppLayout toggleTheme={toggleTheme} theme={theme} />} />
      </Routes>
    </Router>
  );
}

export default App;










