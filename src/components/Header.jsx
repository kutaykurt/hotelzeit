import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../theme/ThemeContext';
import { Sun, Moon, Search, Heart, User, Hotel } from 'lucide-react';
import './Header.css';

const Header = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <div className="container header-content">
                <Link to="/" className="logo">
                    <Hotel size={28} className="logo-icon" />
                    <span>Hotel<span>Zeit</span></span>
                </Link>

                <nav className="nav">
                    <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Startseite
                    </NavLink>
                    <NavLink to="/suche" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Hotels suchen
                    </NavLink>
                    <NavLink to="/favoriten" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Favoriten
                    </NavLink>
                    <NavLink to="/profil" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Profil
                    </NavLink>
                </nav>

                <div className="header-actions">
                    <button className="action-btn" aria-label="Suche">
                        <Search size={20} />
                    </button>
                    <button className="action-btn theme-toggle" onClick={toggleTheme} aria-label="Theme umschalten">
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <Link to="/profil" className="profile-icon">
                        <User size={20} />
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
