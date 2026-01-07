import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSearchHotelsQuery } from '../services/hotelApi';
import HotelCard from '../components/HotelCard';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import './Search.css';

const Search = () => {
    const [searchParams] = useSearchParams();
    const cityCode = searchParams.get('city') || 'IST';
    const cityName = searchParams.get('name') || 'der Türkei';

    const { data: hotels, isLoading, isError } = useSearchHotelsQuery({ cityCode });

    // Filter State
    const [filters, setFilters] = useState({
        priceRange: [], // ['0-50', '50-100', etc]
        stars: [],      // [3, 4, 5]
        amenities: []   // ['Pool', 'WLAN', etc]
    });

    const [activeSort, setActiveSort] = useState('Empfohlen');
    const [showSortDropdown, setShowSortDropdown] = useState(false);

    const toggleFilter = (category, value) => {
        setFilters(prev => {
            const current = prev[category];
            const next = current.includes(value)
                ? current.filter(v => v !== value)
                : [...current, value];
            return { ...prev, [category]: next };
        });
    };

    const filteredAndSortedHotels = useMemo(() => {
        if (!hotels) return [];

        let result = [...hotels];

        // 1. Filterung
        if (filters.priceRange.length > 0) {
            result = result.filter(hotel => {
                if (filters.priceRange.includes('0-100') && hotel.price <= 100) return true;
                if (filters.priceRange.includes('100-200') && hotel.price > 100 && hotel.price <= 200) return true;
                if (filters.priceRange.includes('200+') && hotel.price > 200) return true;
                return false;
            });
        }

        if (filters.stars.length > 0) {
            result = result.filter(hotel => filters.stars.includes(hotel.stars));
        }

        if (filters.amenities.length > 0) {
            result = result.filter(hotel =>
                filters.amenities.every(a => hotel.amenities.includes(a))
            );
        }

        // 2. Sortierung
        switch (activeSort) {
            // "Empfohlen" lässt die API-Sortierung (oder unser Mock)
            case 'Preis: Niedrigster zuerst':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'Preis: Höchster zuerst':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'Sterne: Absteigend':
                result.sort((a, b) => b.stars - a.stars);
                break;
            default:
                break;
        }

        return result;
    }, [hotels, filters, activeSort]);

    if (isError) return (
        <div className="container error-container" style={{ padding: '100px 20px', textAlign: 'center' }}>
            <h3>Hoppla! Etwas ist schiefgelaufen.</h3>
            <p>Wir konnten die Hotels momentan nicht laden. Bitte versuchen Sie es später erneut.</p>
        </div>
    );

    return (
        <div className="search-page container">
            <div className="search-header">
                <div className="search-meta">
                    <h2>Hotels in {cityName}</h2>
                    <p>
                        {filteredAndSortedHotels.length} Unterkünfte gefunden
                        {searchParams.get('guests') && ` • ${searchParams.get('guests')} Gäste`}
                        {searchParams.get('checkIn') && ` • ${searchParams.get('checkIn')} bis ${searchParams.get('checkOut')}`}
                    </p>
                </div>

                <div className="search-controls">
                    <div className="sort-dropdown-container">
                        <div className="sort-dropdown" onClick={() => setShowSortDropdown(!showSortDropdown)}>
                            <span>Sortieren nach: <strong>{activeSort}</strong></span>
                            <ChevronDown size={16} />
                        </div>
                        {showSortDropdown && (
                            <div className="sort-menu">
                                {['Empfohlen', 'Preis: Niedrigster zuerst', 'Preis: Höchster zuerst', 'Sterne: Absteigend'].map(option => (
                                    <div
                                        key={option}
                                        className={`sort-option ${activeSort === option ? 'active' : ''}`}
                                        onClick={() => {
                                            setActiveSort(option);
                                            setShowSortDropdown(false);
                                        }}
                                    >
                                        {option}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="search-layout">
                <aside className="search-sidebar">
                    <div className="filter-group">
                        <h4>Preis pro Nacht</h4>
                        <div className="filter-options">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.priceRange.includes('0-100')}
                                    onChange={() => toggleFilter('priceRange', '0-100')}
                                /> 0€ - 100€
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.priceRange.includes('100-200')}
                                    onChange={() => toggleFilter('priceRange', '100-200')}
                                /> 100€ - 200€
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.priceRange.includes('200+')}
                                    onChange={() => toggleFilter('priceRange', '200+')}
                                /> 200€+
                            </label>
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Sternebewertung</h4>
                        <div className="filter-options">
                            {[5, 4, 3].map(star => (
                                <label key={star}>
                                    <input
                                        type="checkbox"
                                        checked={filters.stars.includes(star)}
                                        onChange={() => toggleFilter('stars', star)}
                                    /> {star} Sterne
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Ausstattung</h4>
                        <div className="filter-options">
                            {['Pool', 'WLAN', 'Zimmerservice'].map(amenity => (
                                <label key={amenity}>
                                    <input
                                        type="checkbox"
                                        checked={filters.amenities.includes(amenity)}
                                        onChange={() => toggleFilter('amenities', amenity)}
                                    /> {amenity}
                                </label>
                            ))}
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
                        <>
                            {filteredAndSortedHotels.length > 0 ? (
                                <div className="hotels-grid">
                                    {filteredAndSortedHotels.map(hotel => (
                                        <HotelCard key={hotel.id} hotel={hotel} />
                                    ))}
                                </div>
                            ) : (
                                <div className="no-results">
                                    <h3>Keine Ergebnisse</h3>
                                    <p>Versuchen Sie, Ihre Filter anzupassen.</p>
                                    <button onClick={() => setFilters({ priceRange: [], stars: [], amenities: [] })} className="reset-btn">
                                        Alle Filter zurücksetzen
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Search;
