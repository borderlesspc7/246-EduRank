import React from "react";
import "./Header.css";
import { MdMenu, MdLogout } from "react-icons/md";
import { useAuth } from "../../../hooks/useAuth";

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { logout, user } = useAuth();
  return (
    <header className="header">
      <div className="header__left">
        <button className="header__menu-btn" onClick={onMenuClick}>
          <MdMenu />
        </button>
        <h1 className="header__title">EduRank</h1>
      </div>

      <div className="header__right">
        <div className="header__user">
          <div className="header__user-info">
            <span className="header__user-name">{user?.name || "Usuário"}</span>
            <span className="header__user-email">
              {user?.email || "user@email.com"}
            </span>
          </div>
          <div className="header__user-avatar">
            {user?.name?.charAt(0) || "U"}
          </div>
          <button className="header__logout-btn" onClick={logout}>
            <MdLogout />
          </button>
        </div>
      </div>
    </header>
  );
};
