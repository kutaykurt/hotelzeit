import React from 'react';
import { Link } from 'react-router-dom';
import { Hotel, Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-info">
                    <Link to="/" className="logo">
                        <Hotel size={24} className="logo-icon" />
                        <span>Hotel<span>Zeit</span></span>
                    </Link>
                    <p className="footer-desc">
                        Ihre erste Wahl für erstklassige Unterkünfte weltweit. Erleben Sie Luxus, Komfort und unvergessliche Momente mit HotelZeit.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-icon"><Facebook size={20} /></a>
                        <a href="#" className="social-icon"><Instagram size={20} /></a>
                        <a href="#" className="social-icon"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <h4>Navigation</h4>
                    <Link to="/">Startseite</Link>
                    <Link to="/suche">Hotels suchen</Link>
                    <Link to="/favoriten">Favoriten</Link>
                    <Link to="/profil">Mein Konto</Link>
                </div>

                <div className="footer-links">
                    <h4>Unternehmen</h4>
                    <Link to="/ueber-uns">Über uns</Link>
                    <Link to="/kontakt">Kontakt</Link>
                    <Link to="/karriere">Karriere</Link>
                </div>

                <div className="footer-links">
                    <h4>Rechtliches</h4>
                    <Link to="/datenschutz">Datenschutz</Link>
                    <Link to="/impressum">Impressum</Link>
                    <Link to="/agb">AGB</Link>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} HotelZeit. Alle Rechte vorbehalten.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
