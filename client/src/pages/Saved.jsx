import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import api, { getErrorMessage } from '../api';
import ListingCard from '../components/ListingCard';
export default function Saved() {
  const [listings, setListings] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const load = () => { setLoading(true); api.get('/users/favorites').then(({ data }) => setListings(data.listings)).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  return <main className="container page-spacing"><div className="page-intro"><span className="eyebrow">YOUR SHORTLIST</span><h1>Saved stays</h1><p>All the places you want to come back to.</p></div>{error && <div className="inline-error">{error}</div>}{loading ? <div className="page-loader"><span className="loader"/>Loading saved stays…</div> : listings.length ? <div className="listing-grid">{listings.map((listing) => <ListingCard key={listing._id} listing={listing} onFavoriteChange={load}/>)}</div> : <div className="empty-state"><span className="empty-icon"><Heart size={25}/></span><h2>Your saved stays will show up here</h2><p>Tap the heart on any place you love to keep it close.</p><Link to="/explore" className="button button-primary">Explore stays <ArrowRight size={16}/></Link></div>}</main>;
}
