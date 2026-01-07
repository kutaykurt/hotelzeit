import React from 'react';
import { useSelector } from 'react-redux';
import HotelCard from '../components/HotelCard';
import './Favorites.css';

const Favorites = () => {
    const favorites = useSelector((state) => state.favorites.items);

    return (
        <div className="favorites-page container">
            <div className="favorites-header">
                <h2>Meine Favoriten</h2>
                <p>{favorites.length} gespeicherte Unterkünfte</p>
            </div>

            {favorites.length === 0 ? (
                <div className="empty-favorites">
                    <div className="empty-icon">❤️</div>
                    <h3>Noch keine Favoriten</h3>
                    <p>Entdecken Sie Hotels und klicken Sie auf das Herzsymbol, um sie hier zu speichern.</p>
                    <a href="/suche" className="browse-btn">Hotels entdecken</a>
                </div>
            ) : (
                <div className="hotels-grid">
                    {favorites.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;
