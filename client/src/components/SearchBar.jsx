import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, CalendarDays, Users } from 'lucide-react';
export default function SearchBar({ compact = false, initial = {} }) {
  const [location, setLocation] = useState(initial.location || '');
  const [checkIn, setCheckIn] = useState(initial.checkIn || '');
  const [checkOut, setCheckOut] = useState(initial.checkOut || '');
  const [guests, setGuests] = useState(initial.guests || '2');
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set('location', location.trim());
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    navigate(`/explore?${params.toString()}`);
  };
  return <form className={`search-bar ${compact ? 'search-bar-compact' : ''}`} onSubmit={submit}>
    <label className="search-field location-field"><span><MapPin size={16}/> Where</span><input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Search destinations" /></label>
    <label className="search-field"><span><CalendarDays size={16}/> Check in</span><input type="date" value={checkIn} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setCheckIn(e.target.value)} /></label>
    <label className="search-field"><span><CalendarDays size={16}/> Check out</span><input type="date" value={checkOut} min={checkIn || new Date().toISOString().slice(0, 10)} onChange={(e) => setCheckOut(e.target.value)} /></label>
    <label className="search-field guest-field"><span><Users size={16}/> Guests</span><select value={guests} onChange={(e) => setGuests(e.target.value)}>{[1,2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n} guest{n === 1 ? '' : 's'}</option>)}</select></label>
    <button className="search-submit" aria-label="Search stays"><Search size={19}/>{!compact && <span>Search</span>}</button>
  </form>;
}
