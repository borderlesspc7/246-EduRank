import React, { useState } from "react";
import { Header } from "./Header/Header";
import { Sidebar } from "./Sidebar/Sidebar";
import "./Layout.css";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="layout">
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

      <div className="layout__main">
        <Header onMenuClick={toggleSidebar} />

        <main className="layout__content">{children}</main>
      </div>

      {sidebarOpen && (
        <div className="layout__sidebar-overlay" onClick={toggleSidebar} />
      )}
    </div>
  );
};
