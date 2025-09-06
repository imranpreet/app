import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./Sidebar.css";

const SidebarLayout = () => {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Menu</h2>
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/recipes" className="nav-link">Recipes</NavLink>
        <NavLink to="/favorites" className="nav-link">Favorites</NavLink>
        <NavLink to="/add" className="nav-link">Add Recipe</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
      </aside>

      {/* Main Content */}
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
};

export default SidebarLayout;
