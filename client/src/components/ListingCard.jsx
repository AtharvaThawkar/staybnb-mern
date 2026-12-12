import { useEffect, useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function ListingCard({ listing, onFavoriteChange }) {
  const { user, updateFavorites } = useAuth();
  const favoriteIds = user?.favorites?.map((id) => String(id)) || [];
  const isFavorite = favoriteIds.includes(String(listing._id));
  const [isSaved, setIsSaved] = useState(isFavorite);
  useEffect(() => setIsSaved(isFavorite), [isFavorite]);
  const save = async (event) => {
    event.preventDefault(); event.stopPropagation();
    if (!user) { window.location.href = '/login'; return; }
    try { const { data } = await api.post(`/users/favorites/${listing._id}`); setIsSaved(data.isFavorite); updateFavorites(data.favorites); onFavoriteChange?.(); }
    catch (error) { console.error(error); }
  };
  const hero = listing.images?.[0] || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85';
  return <article className="listing-card">
    <Link to={`/listing/${listing._id}`} className="listing-image-wrap">
      <img src={hero} alt={listing.title} loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80'; }} />
      <button className={`heart-button ${isSaved ? 'is-saved' : ''}`} onClick={save} aria-label={isSaved ? 'Remove from saved' : 'Save stay'}><Heart size={19} fill={isSaved ? 'currentColor' : 'none'}/></button>
      <span className="image-tag">Guest favourite</span>
    </Link>
    <Link to={`/listing/${listing._id}`} className="listing-info">
      <div className="listing-title-row"><h3>{listing.city}, {listing.country}</h3><span className="rating"><Star size={14} fill="currentColor"/>{Number(listing.rating || 4.8).toFixed(2)}</span></div>
      <p className="listing-subtitle">{listing.title}</p>
      <p className="listing-meta">{listing.propertyType} · {listing.maxGuests} guests · {listing.bedrooms} bedroom{listing.bedrooms === 1 ? '' : 's'}</p>
      <p className="listing-price"><strong>₹{Number(listing.pricePerNight).toLocaleString('en-IN')}</strong> <span>/ night</span></p>
    </Link>
  </article>;
}
