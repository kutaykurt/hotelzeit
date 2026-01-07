import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetHotelDetailsQuery } from '../services/hotelApi';
import { Star, MapPin, Wifi, Coffee, Utensils, Waves, Shield, Calendar, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice';
import { addReview } from '../store/reviewsSlice';
import './HotelDetail.css';

const HotelDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { data: hotel, isLoading, isError } = useGetHotelDetailsQuery(id);
    const favorites = useSelector((state) => state.favorites.items);
    const globalReviews = useSelector((state) => state.reviews.items[id] || []);
    const isFavorite = favorites.some((item) => item.id === id);

    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '', name: '' });

    const handleFavorite = () => dispatch(toggleFavorite(hotel));

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (!reviewForm.comment || !reviewForm.name) return;
        dispatch(addReview({ hotelId: id, review: reviewForm }));
        setReviewForm({ rating: 5, comment: '', name: '' });
    };

    if (isLoading) return <div className="container" style={{ padding: '100px' }}>Lade Details...</div>;
    if (isError) return <div className="container">Hotel nicht gefunden.</div>;

    return (
        <div className="hotel-detail-page">
            <section className="hotel-hero">
                <div className="container hero-inner">
                    <div className="hero-images">
                        <img src={hotel.image} alt={hotel.name} className="main-img" />
                        <div className="side-images">
                            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80" alt="Room" />
                            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80" alt="Pool" />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container detail-content">
                <div className="detail-main">
                    <div className="detail-header">
                        <div>
                            <div className="stars">
                                {[...Array(hotel.stars)].map((_, i) => <Star key={i} size={18} fill="var(--star)" color="var(--star)" />)}
                            </div>
                            <h1>{hotel.name}</h1>
                            <div className="location">
                                <MapPin size={18} />
                                <span>{hotel.city}, {hotel.country}</span>
                            </div>
                        </div>
                        <button className={`fav-btn-large ${isFavorite ? 'active' : ''}`} onClick={handleFavorite}>
                            <Heart size={24} fill={isFavorite ? 'var(--error)' : 'none'} color={isFavorite ? 'var(--error)' : 'currentColor'} />
                            <span>{isFavorite ? 'Gespeichert' : 'Speichern'}</span>
                        </button>
                    </div>

                    <div className="description">
                        <h3>Beschreibung</h3>
                        <p>{hotel.description}</p>
                        <p>Erleben Sie erstklassigen Service und gehobene Ausstattung in einer der besten Lagen der Stadt. Das {hotel.name} bietet Ihnen alles, was Sie für einen perfekten Aufenthalt benötigen, egal ob Sie privat oder geschäftlich reisen.</p>
                    </div>

                    <div className="amenities-grid">
                        <h3>Ausstattung</h3>
                        <div className="tags">
                            <div className="tag"><Wifi size={20} /> <span>Kostenloses WLAN</span></div>
                            <div className="tag"><Waves size={20} /> <span>Infinity Pool</span></div>
                            <div className="tag"><Coffee size={20} /> <span>Premium Frühstück</span></div>
                            <div className="tag"><Utensils size={20} /> <span>Restaurant</span></div>
                            <div className="tag"><Shield size={20} /> <span>24h Sicherheit</span></div>
                        </div>
                    </div>

                    <section className="reviews-section">
                        <h3>Bewertungen</h3>
                        <div className="review-stats">
                            <div className="big-rating">{hotel.stars}.0</div>
                            <div className="rating-info">
                                <strong>Hervorragend</strong>
                                <span>Basierend auf {128 + globalReviews.length} Bewertungen</span>
                            </div>
                        </div>

                        <div className="reviews-list">
                            {globalReviews.map((rev) => (
                                <div key={rev.id} className="review-card">
                                    <div className="rev-header">
                                        <strong>{rev.name}</strong>
                                        <span>{rev.date}</span>
                                    </div>
                                    <div className="rev-stars">
                                        {[...Array(rev.rating)].map((_, i) => <Star key={i} size={14} fill="var(--star)" color="var(--star)" />)}
                                    </div>
                                    <p>{rev.comment}</p>
                                </div>
                            ))}
                            <div className="review-card">
                                <div className="rev-header">
                                    <strong>Maximilian M.</strong>
                                    <span>12.12.2025</span>
                                </div>
                                <div className="rev-stars">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--star)" color="var(--star)" />)}
                                </div>
                                <p>Ein wundervolles Hotel! Der Service war erstklassig und das Frühstücksbuffet ließ keine Wünsche offen.</p>
                            </div>
                        </div>

                        <form className="add-review" onSubmit={handleReviewSubmit}>
                            <h4>Bewertung abgeben</h4>
                            <input
                                type="text"
                                placeholder="Ihr Name"
                                value={reviewForm.name}
                                onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                                required
                            />
                            <select
                                value={reviewForm.rating}
                                onChange={(e) => setReviewForm({ ...reviewForm, rating: parseInt(e.target.value) })}
                            >
                                <option value="5">5 Sterne</option>
                                <option value="4">4 Sterne</option>
                                <option value="3">3 Sterne</option>
                                <option value="2">2 Sterne</option>
                                <option value="1">1 Stern</option>
                            </select>
                            <textarea
                                placeholder="Ihr Kommentar..."
                                rows="4"
                                value={reviewForm.comment}
                                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                required
                            ></textarea>
                            <button type="submit" className="submit-btn" disabled={!reviewForm.comment || !reviewForm.name}>Bewertung senden</button>
                        </form>
                    </section>
                </div>

                <aside className="booking-card">
                    <div className="price-info">
                        <span className="price">{hotel.price}€</span>
                        <span className="per-night">/ Nacht</span>
                    </div>
                    <div className="booking-form">
                        <div className="form-group">
                            <label>Zeitraum</label>
                            <div className="input-with-icon">
                                <Calendar size={18} />
                                <input type="text" placeholder="15.02. - 22.02." readOnly />
                            </div>
                        </div>
                        <button className="book-btn">Jetzt reservieren (Demo)</button>
                        <p className="hint">Keine Zahlung erforderlich - Sie zahlen im Hotel.</p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default HotelDetail;
