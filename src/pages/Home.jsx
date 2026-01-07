import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Plus, Minus, X } from 'lucide-react';
import { useSearchCitiesQuery, useGetTravelRecommendationsQuery } from '../services/hotelApi';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();
    const [searchLocation, setSearchLocation] = useState('');
    const [debouncedLocation, setDebouncedLocation] = useState('');
    const [selectedCity, setSelectedCity] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Dates & Guests
    const [dates, setDates] = useState({ checkIn: '', checkOut: '' });
    const [guests, setGuests] = useState(1);
    const [showGuestPicker, setShowGuestPicker] = useState(false);

    const { data: cities, isFetching } = useSearchCitiesQuery(debouncedLocation, {
        skip: debouncedLocation.length < 2
    });

    const { data: recommendations, isLoading: recommendationsLoading } = useGetTravelRecommendationsQuery('PAR,LON,IST');

    const hotelImages = [
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
    ];

    const suggestionsRef = useRef(null);
    const guestPickerRef = useRef(null);

    // Debounce effects
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedLocation(searchLocation), 300);
        return () => clearTimeout(timer);
    }, [searchLocation]);

    // Click outside handlers
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
            if (guestPickerRef.current && !guestPickerRef.current.contains(event.target)) {
                setShowGuestPicker(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = () => {
        const cityCode = selectedCity?.cityCode || 'IST';
        const cityName = selectedCity?.name || searchLocation || 'Istanbul';
        navigate(`/suche?city=${cityCode}&name=${cityName}&guests=${guests}&checkIn=${dates.checkIn}&checkOut=${dates.checkOut}`);
    };

    const handleInspiration = (cityCode, name) => {
        navigate(`/suche?city=${cityCode}&name=${name}`);
    };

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
                            {/* Destination Input */}
                            <div className="search-input-wrapper">
                                <div className="search-input" onClick={() => setShowSuggestions(true)}>
                                    <MapPin size={20} className="input-icon" />
                                    <div className="input-group">
                                        <label>Wohin?</label>
                                        <input
                                            type="text"
                                            placeholder="Land oder Stadt"
                                            value={searchLocation}
                                            onChange={(e) => {
                                                setSearchLocation(e.target.value);
                                                setShowSuggestions(true);
                                                setSelectedCity(null);
                                            }}
                                        />
                                    </div>
                                </div>
                                {showSuggestions && (searchLocation.length >= 2) && (
                                    <div className="suggestions-menu" ref={suggestionsRef}>
                                        {isFetching ? (
                                            <div className="suggestion-item loading">Suche läuft...</div>
                                        ) : cities?.length > 0 ? (
                                            cities.map((city) => (
                                                <div
                                                    key={city.cityCode}
                                                    className="suggestion-item"
                                                    onClick={() => {
                                                        setSelectedCity(city);
                                                        setSearchLocation(city.name);
                                                        setShowSuggestions(false);
                                                    }}
                                                >
                                                    <MapPin size={14} />
                                                    <div className="suggestion-info">
                                                        <span className="city-name">{city.name}</span>
                                                        <span className="country-code">{city.countryCode}</span>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="suggestion-item">Keine Stadt gefunden</div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="search-divider"></div>

                            {/* Date Input */}
                            <div className="search-input">
                                <Calendar size={20} className="input-icon" />
                                <div className="input-group">
                                    <label>Zeitraum</label>
                                    <div className="date-inputs">
                                        <input
                                            type="date"
                                            value={dates.checkIn}
                                            onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
                                        />
                                        <span>-</span>
                                        <input
                                            type="date"
                                            value={dates.checkOut}
                                            onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="search-divider"></div>

                            {/* Guest Input */}
                            <div className="search-input-wrapper">
                                <div className="search-input" onClick={() => setShowGuestPicker(!showGuestPicker)}>
                                    <Users size={20} className="input-icon" />
                                    <div className="input-group">
                                        <label>Gäste</label>
                                        <div className="guest-display">
                                            {guests} {guests === 1 ? 'Gast' : 'Gäste'}
                                        </div>
                                    </div>
                                </div>
                                {showGuestPicker && (
                                    <div className="guest-picker" ref={guestPickerRef}>
                                        <div className="guest-row">
                                            <span>Erwachsene</span>
                                            <div className="counter-controls">
                                                <button onClick={() => setGuests(Math.max(1, guests - 1))}>
                                                    <Minus size={14} />
                                                </button>
                                                <span>{guests}</span>
                                                <button onClick={() => setGuests(Math.min(10, guests + 1))}>
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button className="search-submit" onClick={handleSearch}>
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

            {/* Travel Recommendations (Super Upgrade) */}
            <section className="container section">
                <h2 className="section-title">Wohin als Nächstes?</h2>
                <div className="recommendations-grid">
                    {recommendationsLoading ? (
                        <p>Analysiere Trends...</p>
                    ) : (recommendations?.length > 0 ? recommendations : [
                        { name: 'Nizza', iataCode: 'NCE', subType: 'CITY' },
                        { name: 'Rom', iataCode: 'ROM', subType: 'CITY' },
                        { name: 'Barcelona', iataCode: 'BCN', subType: 'CITY' },
                        { name: 'Berlin', iataCode: 'BER', subType: 'CITY' }
                    ]).slice(0, 4).map((rec, idx) => (
                        <div key={idx} className="recommendation-card" onClick={() => handleInspiration(rec.iataCode, rec.name)}>
                            <div className="rec-badge">KI-Tipp</div>
                            <img src={hotelImages[idx % hotelImages.length]} alt={rec.name} />
                            <div className="rec-info">
                                <h3>{rec.name}</h3>
                                <span>Perfekt für deine nächste Reise</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Inspirations Section */}
            <section className="inspirations-section">
                <div className="container">
                    <h2 className="section-title">Reise-Inspirationen</h2>
                    <div className="inspirations-grid">
                        <div className="inspiration-card" onClick={() => handleInspiration('BER', 'Deutschland')}>
                            <img src="https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=400&q=80" alt="Deutschland" />
                            <div className="inspiration-info">
                                <h3>Deutschland</h3>
                                <p>Urbane Abenteuer & idyllische Natur</p>
                            </div>
                        </div>
                        <div className="inspiration-card" onClick={() => handleInspiration('IST', 'Türkei')}>
                            <img src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=400&q=80" alt="Türkei" />
                            <div className="inspiration-info">
                                <h3>Türkei</h3>
                                <p>Sonne, Meer & jahrtausendealte Kultur</p>
                            </div>
                        </div>
                        <div className="inspiration-card" onClick={() => handleInspiration('LON', 'Europa')}>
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
