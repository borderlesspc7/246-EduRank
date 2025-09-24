import "./Sidebar.css";
import React from "react";
import {
  MdDashboard,
  MdSchool,
  MdStar,
  MdBarChart,
  MdClose,
} from "react-icons/md";
import { paths } from "../../../routes/paths";
import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  isActive?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const location = useLocation();

  const menuItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: MdDashboard,
      path: paths.dashboard,
    },
    {
      id: "turmas",
      label: "Turmas",
      icon: MdSchool,
      path: "/turmas",
    },
    {
      id: "avaliacoes",
      label: "Avaliações",
      icon: MdStar,
      path: "/avaliacoes",
    },
    {
      id: "relatorios",
      label: "Relatórios",
      icon: MdBarChart,
      path: "/relatorios",
    },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "sidebar--open" : ""}`}>
      <div className="sidebar__header">
        <h2 className="sidebar__title">EduRank</h2>
        <button className="sidebar__close" onClick={onToggle}>
          <MdClose />
        </button>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__menu">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.id} className="sidebar__item">
                <Link
                  to={item.path}
                  className={`sidebar__link ${
                    isActive ? "sidebar__link--active" : ""
                  }`}
                >
                  <IconComponent className="sidebar__icon" />
                  <span className="sidebar__label">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
