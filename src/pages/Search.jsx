import React, { useState } from 'react';
import { useSearchHotelsQuery } from '../services/hotelApi';
import HotelCard from '../components/HotelCard';
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import './Search.css';

const Search = () => {
    const { data: hotels, isLoading, isError } = useSearchHotelsQuery({ cityCode: 'IST' });
    const [activeSort, setActiveSort] = useState('Empfohlen');

    if (isError) return (
        <div className="container error-container">
            <h3>Hoppla! Etwas ist schiefgelaufen.</h3>
            <p>Wir konnten die Hotels momentan nicht laden. Bitte versuchen Sie es später erneut.</p>
        </div>
    );

    return (
        <div className="search-page container">
            <div className="search-header">
                <div className="search-meta">
                    <h2>Hotels in der Türkei</h2>
                    <p>{hotels?.length || 0} Unterkünfte gefunden</p>
                </div>

                <div className="search-controls">
                    <div className="sort-dropdown">
                        <span>Sortieren nach: <strong>{activeSort}</strong></span>
                        <ChevronDown size={16} />
                    </div>
                    <button className="filter-btn">
                        <SlidersHorizontal size={18} />
                        <span>Filter</span>
                    </button>
                </div>
            </div>

            <div className="search-layout">
                <aside className="search-sidebar">
                    <div className="filter-group">
                        <h4>Preisbereich</h4>
                        <div className="filter-options">
                            <label><input type="checkbox" /> 0€ - 50€</label>
                            <label><input type="checkbox" /> 50€ - 100€</label>
                            <label><input type="checkbox" /> 100€ - 200€</label>
                            <label><input type="checkbox" /> 200€+</label>
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Sternebewertung</h4>
                        <div className="filter-options">
                            <label><input type="checkbox" /> 5 Sterne</label>
                            <label><input type="checkbox" /> 4 Sterne</label>
                            <label><input type="checkbox" /> 3 Sterne</label>
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Ausstattung</h4>
                        <div className="filter-options">
                            <label><input type="checkbox" /> Pool</label>
                            <label><input type="checkbox" /> WLAN</label>
                            <label><input type="checkbox" /> Spa</label>
                            <label><input type="checkbox" /> Fitnessstudio</label>
                        </div>
                    </div>
                </aside>

                <main className="search-results">
                    {isLoading ? (
                        <div className="hotels-grid">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="hotel-card-skeleton">
                                    <div className="skeleton img-skeleton"></div>
                                    <div className="skeleton title-skeleton"></div>
                                    <div className="skeleton text-skeleton"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="hotels-grid">
                            {hotels?.map(hotel => (
                                <HotelCard key={hotel.id} hotel={hotel} />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Search;
