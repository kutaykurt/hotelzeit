import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import {
    useGetHotelDetailsQuery,
    useGetSafetyRatingsQuery,
    useGetLocationScoresQuery,
    useGetPointsOfInterestQuery,
    useGetActivitiesQuery
} from '../services/hotelApi';
import { Star, MapPin, Wifi, Coffee, Utensils, Waves, Shield, Calendar, Heart, ShieldAlert, ShoppingBag, Music, Plane } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice';
import { addReview } from '../store/reviewsSlice';
import './HotelDetail.css';

const HotelDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { data: hotelData, isLoading: detailLoading } = useGetHotelDetailsQuery(id);
    const favorites = useSelector((state) => state.favorites.items);
    const globalReviews = useSelector((state) => state.reviews.items[id] || []);

    const hotel = hotelData || {
        id,
        name: 'Premium Unterbringung',
        city: 'Istanbul',
        country: 'Türkei',
        stars: 5,
        description: 'Dieses exklusive Hotel bietet Ihnen höchsten Komfort und eine unvergessliche Aussicht.',
        price: 185,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        location: { lat: 41.0082, lon: 28.9784 }
    };

    const isFavorite = favorites.some((item) => item.id === id);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '', name: '' });

    // Advanced Data Queries
    const { data: safety } = useGetSafetyRatingsQuery(hotel.location, { skip: !hotel.location });
    const { data: scores } = useGetLocationScoresQuery(hotel.location, { skip: !hotel.location });
    const { data: pois } = useGetPointsOfInterestQuery(hotel.location, { skip: !hotel.location });
    const { data: activities } = useGetActivitiesQuery(hotel.location, { skip: !hotel.location });

    const handleFavorite = () => dispatch(toggleFavorite(hotel));

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (!reviewForm.comment || !reviewForm.name) return;
        dispatch(addReview({ hotelId: id, review: reviewForm }));
        setReviewForm({ rating: 5, comment: '', name: '' });
    };

    if (detailLoading) return <div className="container" style={{ padding: '100px' }}>Lade Details...</div>;

    const ScoreTag = ({ score, label, icon: Icon }) => (
        <div className="score-tag">
            <div className="score-header">
                <Icon size={16} />
                <span>{label}</span>
            </div>
            <div className="score-bar-bg">
                <div className="score-bar-fill" style={{ width: `${(score / 50) * 100}%` }}></div>
            </div>
            <span className="score-value">{score > 70 ? 'Top' : score > 40 ? 'Gut' : 'Okay'}</span>
        </div>
    );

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

                    {/* Area Insights (Super Upgrade) */}
                    <div className="area-insights">
                        <div className="insight-card safety-check">
                            <h3><Shield size={20} /> Viertel-Sicherheit</h3>
                            <div className="safety-grid">
                                {[
                                    { key: 'theft', label: 'Schutz vor Diebstahl' },
                                    { key: 'medical', label: 'Mediz. Versorgung' },
                                    { key: 'women', label: 'Sicherheit (nachts)' }
                                ].map((item) => {
                                    // Amadeus: 0 is safest, 100 is least safe.
                                    // We invert it: 100 is safest (full bar)
                                    const rawScore = safety?.[item.key] || 20;
                                    const safetyLevel = 100 - rawScore;
                                    const color = safetyLevel > 70 ? 'var(--success)' : safetyLevel > 40 ? 'var(--warning)' : 'var(--error)';
                                    const statusText = safetyLevel > 80 ? 'Sehr Sicher' : safetyLevel > 60 ? 'Sicher' : safetyLevel > 40 ? 'Moderat' : 'Vorsicht';

                                    return (
                                        <div key={item.key} className="safety-item-v2">
                                            <div className="safety-info-meta">
                                                <span>{item.label}</span>
                                                <span className="safety-status" style={{ color }}>{statusText}</span>
                                            </div>
                                            <div className="safety-bar-wrap">
                                                <div className="safety-bar-fill" style={{ width: `${safetyLevel}%`, background: color }}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <p className="insight-hint">Echtzeit-Sicherheitsdaten für dieses Viertel.</p>
                        </div>

                        <div className="insight-card vibe-check">
                            <h3><Music size={20} /> Vibe des Viertels</h3>
                            <div className="scores-grid">
                                <ScoreTag score={scores?.shopping || 85} label="Shopping" icon={ShoppingBag} />
                                <ScoreTag score={scores?.nightLife || 65} label="Nachtleben" icon={Music} />
                                <ScoreTag score={scores?.restaurant || 92} label="Kulinarik" icon={Utensils} />
                            </div>
                        </div>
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

                    {/* Nearby Attractions */}
                    <section className="nearby-section">
                        <h3>In der Nähe</h3>
                        <div className="poi-grid">
                            {(pois?.length > 0 ? pois : [
                                { name: 'Historisches Zentrum', category: 'SIGHTS' },
                                { name: 'Zentraler Marktplatz', category: 'SHOPPING' },
                                { name: 'Stadtpark', category: 'PARK' }
                            ]).slice(0, 4).map((poi, idx) => (
                                <div key={idx} className="poi-card">
                                    <MapPin size={16} color="var(--primary)" />
                                    <div>
                                        <strong>{poi.name}</strong>
                                        <span>{poi.category}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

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
