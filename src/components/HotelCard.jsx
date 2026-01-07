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
        e.preventDefault();
        e.stopPropagation();
        dispatch(toggleFavorite(hotel));
    };

    return (
        <Link to={`/hotel/${hotel.id}`} className="hotel-card">
            <div className="hotel-image-container">
                <img src={hotel.image} alt={hotel.name} className="hotel-image" />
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
                    <h3 className="hotel-name">{hotel.name}</h3>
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
                    <button className="view-details-btn">Details</button>
                </div>
            </div>
        </Link>
    );
};

export default HotelCard;
