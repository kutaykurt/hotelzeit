import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import './Home.css';

const Home = () => {
    const [searchParams, setSearchParams] = useState({
        location: '',
        dates: '',
        guests: 1
    });

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1>Finden Sie Ihr perfektes Zuhause auf Zeit</h1>
                    <p>Entdecken Sie exklusive Hotels und unvergessliche Erlebnisse weltweit.</p>

                    <div className="search-bar-container">
                        <div className="search-bar">
                            <div className="search-input">
                                <MapPin size={20} className="input-icon" />
                                <div className="input-group">
                                    <label>Wohin?</label>
                                    <input type="text" placeholder="Land oder Stadt auswählen" />
                                </div>
                            </div>

                            <div className="search-divider"></div>

                            <div className="search-input">
                                <Calendar size={20} className="input-icon" />
                                <div className="input-group">
                                    <label>Zeitraum</label>
                                    <input type="text" placeholder="Daten wählen" />
                                </div>
                            </div>

                            <div className="search-divider"></div>

                            <div className="search-input">
                                <Users size={20} className="input-icon" />
                                <div className="input-group">
                                    <label>Gäste</label>
                                    <input type="text" placeholder="Gästeanzahl" />
                                </div>
                            </div>

                            <button className="search-submit">
                                <Search size={20} />
                                <span>Suchen</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Hotels Section Placeholder */}
            <section className="container section">
                <h2 className="section-title">Beliebte Hotels</h2>
                <div className="hotels-grid">
                    {/* Hotel Cards will go here */}
                    <p style={{ color: 'var(--text-muted)' }}>Lade Top-Angebote...</p>
                </div>
            </section>

            {/* Inspirations Section */}
            <section className="inspirations-section">
                <div className="container">
                    <h2 className="section-title">Reise-Inspirationen</h2>
                    <div className="inspirations-grid">
                        <div className="inspiration-card">
                            <img src="https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=400&q=80" alt="Deutschland" />
                            <div className="inspiration-info">
                                <h3>Deutschland</h3>
                                <p>Urbane Abenteuer & idyllische Natur</p>
                            </div>
                        </div>
                        <div className="inspiration-card">
                            <img src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=400&q=80" alt="Türkei" />
                            <div className="inspiration-info">
                                <h3>Türkei</h3>
                                <p>Sonne, Meer & jahrtausendealte Kultur</p>
                            </div>
                        </div>
                        <div className="inspiration-card">
                            <img src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=400&q=80" alt="Europa" />
                            <div className="inspiration-info">
                                <h3>Europa</h3>
                                <p>Verborgene Schätze des Kontinents</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
