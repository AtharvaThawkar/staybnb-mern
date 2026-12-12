import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, MapPin, X } from 'lucide-react';
import api, { getErrorMessage } from '../api';
import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';

const types = ['All stays', 'Apartment', 'House', 'Cabin', 'Villa', 'Loft', 'Guesthouse'];
export default function Explore() {
  const [params, setParams] = useSearchParams();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [type, setType] = useState('All stays');
  const [sort, setSort] = useState('recommended');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [refresh, setRefresh] = useState(0);
  const location = params.get('location') || '';
  const guests = params.get('guests') || '';
  const checkIn = params.get('checkIn') || '';
  const checkOut = params.get('checkOut') || '';
  useEffect(() => {
    setLoading(true); setError('');
    api.get('/listings', { params: { location, guests, minPrice, maxPrice, type, sort } }).then(({ data }) => setListings(data.listings)).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false));
  }, [location, guests, minPrice, maxPrice, type, sort, refresh]);
  const clear = () => { setParams({}); setType('All stays'); setMinPrice(''); setMaxPrice(''); setSort('recommended'); };
  return <main className="explore-page container page-spacing">
    <div className="explore-top"><div><span className="eyebrow">FIND YOUR PLACE</span><h1>Explore stays</h1><p>Spaces to slow down, switch off or see somewhere new.</p></div><span className="results-count">{loading ? 'Searching…' : `${listings.length} stays`}</span></div>
    <SearchBar compact initial={{ location, guests, checkIn, checkOut }}/>
    <div className="explore-layout">
      <aside className="filter-panel"><div className="filter-title"><SlidersHorizontal size={18}/><strong>Filters</strong><button onClick={clear}>Clear all</button></div>
        <div className="filter-group"><label>Stay type</label><div className="type-options">{types.map((item) => <button key={item} className={type === item ? 'active' : ''} onClick={() => setType(item)}>{item}</button>)}</div></div>
        <div className="filter-group"><label>Price per night (₹)</label><div className="price-range"><input type="number" min="0" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)}/><span>—</span><input type="number" min="0" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}/></div></div>
        <div className="filter-group"><label>Sort by</label><select className="select-control" value={sort} onChange={(e) => setSort(e.target.value)}><option value="recommended">Recommended</option><option value="top-rated">Top rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div>
      </aside>
      <section className="results-panel">
        <div className="results-heading"><div><h2>{location ? `Stays in ${location}` : 'All stays'}</h2><p>{guests ? `For ${guests} guest${guests === '1' ? '' : 's'}` : 'Find somewhere you will love.'}{checkIn && checkOut ? ` · ${checkIn} to ${checkOut}` : ''}</p></div><span><MapPin size={15}/> Curated places</span></div>
        {error && <div className="error-panel"><strong>Could not load stays</strong><p>{error}</p><button className="button button-dark" onClick={() => setRefresh((n) => n + 1)}>Try again</button></div>}
        {loading && <div className="loading-grid">{[1,2,3,4].map((x) => <div className="skeleton-card" key={x}><div/><span/><span/></div>)}</div>}
        {!loading && !error && listings.length > 0 && <div className="listing-grid results-grid">{listings.map((listing) => <ListingCard key={listing._id} listing={listing}/>)}</div>}
        {!loading && !error && !listings.length && <div className="empty-state"><span className="empty-icon"><SearchIcon/></span><h2>No stays found just yet</h2><p>Try another destination or remove a filter to see more places.</p><button className="button button-outline" onClick={clear}>Clear filters <X size={16}/></button></div>}
      </section>
    </div>
  </main>;
}
function SearchIcon() { return <MapPin size={24}/>; }
