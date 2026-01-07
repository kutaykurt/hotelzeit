import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice';
import './HotelCard.css';

const HotelCard = ({ hotel }) => {
    const dispatch = useDispatch();
    const favorites = useSelector((state) => state.favorites.items);
    const isFavorite = favorites.some((item) => item.id === hotel.id);

    const handleFavoriteClick = (e) => {
        dispatch(toggleFavorite(hotel));
    };

    return (
        <div className="hotel-card">
            <div className="hotel-image-container">
                <Link to={`/hotel/${hotel.id}`}>
                    <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="hotel-image"
                        onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80';
                        }}
                    />
                </Link>
                <button
                    className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                    onClick={handleFavoriteClick}
                    aria-label="Zu Favoriten hinzufügen"
                >
                    <Heart size={20} fill={isFavorite ? 'var(--error)' : 'none'} color={isFavorite ? 'var(--error)' : 'white'} />
                </button>
                <div className="hotel-price-tag">
                    Ab {hotel.price}€ <span>/ Nacht</span>
                </div>
            </div>

            <div className="hotel-info">
                <div className="hotel-header">
                    <Link to={`/hotel/${hotel.id}`} style={{ textDecoration: 'none' }}>
                        <h3 className="hotel-name">{hotel.name}</h3>
                    </Link>
                    <div className="hotel-rating">
                        <Star size={16} fill="var(--star)" color="var(--star)" />
                        <span>{hotel.stars}.0</span>
                    </div>
                </div>

                <div className="hotel-location">
                    <MapPin size={14} />
                    <span>{hotel.city}, {hotel.country}</span>
                </div>

                <p className="hotel-description">
                    {hotel.description.length > 80 ? `${hotel.description.substring(0, 80)}...` : hotel.description}
                </p>

                <div className="hotel-footer">
                    <div className="hotel-amenities">
                        {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                            <span key={idx} className="amenity-tag">{amenity}</span>
                        ))}
                    </div>
                    <Link to={`/hotel/${hotel.id}`} className="view-details-btn" style={{ textDecoration: 'none' }}>
                        Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HotelCard;
