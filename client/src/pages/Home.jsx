import { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Headphones, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../api';
import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';

const destinations = [
  { name: 'Goa', hint: 'For beach days', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=85' },
  { name: 'Manali', hint: 'For mountain air', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=85' },
  { name: 'Jaipur', hint: 'For culture & colour', image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=700&q=85' },
  { name: 'Mumbai', hint: 'For city energy', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=700&q=85' }
];
export default function Home() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/listings').then(({ data }) => setListings(data.listings.slice(0, 8))).catch((e) => setError(getErrorMessage(e, 'Could not load stays.'))); }, []);
  return <>
    <section className="hero-section">
      <div className="hero-image"/>
      <div className="hero-content container">
        <span className="eyebrow hero-eyebrow"><Sparkles size={14}/> YOUR NEXT GETAWAY STARTS HERE</span>
        <h1>Find a place<br/>to <em>belong.</em></h1>
        <p>Thoughtful stays, unique spaces and little moments that make a trip unforgettable.</p>
        <div className="hero-search"><SearchBar/></div>
        <div className="hero-note"><ShieldCheck size={16}/> Handpicked stays. Easy bookings. More memorable trips.</div>
      </div>
      <div className="hero-bottom-note">Stay curious. Stay somewhere different.</div>
    </section>

    <section className="section container destination-section">
      <div className="section-heading"><div><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Where to next?</h2><p>Four moods. A world of possibilities.</p></div><Link className="text-link" to="/explore">Explore all stays <ArrowRight size={17}/></Link></div>
      <div className="destination-grid">{destinations.map((item) => <Link key={item.name} to={`/explore?location=${encodeURIComponent(item.name)}`} className="destination-card"><img src={item.image} alt={item.name}/><span className="destination-overlay"/><span className="destination-copy"><strong>{item.name}</strong><small>{item.hint}</small></span><span className="destination-arrow"><ArrowRight size={18}/></span></Link>)}</div>
    </section>

    <section className="section featured-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">STAYS WORTH SAVING</span><h2>Made for the moment</h2><p>Places with a little something extra.</p></div><Link className="text-link" to="/explore">View all <ArrowRight size={17}/></Link></div>
      {error && <p className="inline-error">{error} Make sure the API and database are running, then refresh.</p>}
      <div className="listing-grid">{listings.map((listing) => <ListingCard key={listing._id} listing={listing}/>)}</div>
      {!listings.length && !error && <div className="empty-inline"><span className="loader"/>Finding lovely places to stay…</div>}
      <div className="center-action"><Link className="button button-outline" to="/explore">Discover more stays <ArrowRight size={17}/></Link></div>
    </div></section>

    <section className="host-banner container"><div className="host-banner-copy"><span className="eyebrow">HAVE A SPACE TO SHARE?</span><h2>Good places make<br/>great stories.</h2><p>Share your space with travellers looking for somewhere that feels a little more like home.</p><Link to="/host" className="button button-dark">Become a host <ArrowRight size={17}/></Link></div><div className="host-banner-image"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1300&q=85" alt="Warm modern home interior"/></div><div className="host-stamp">YOUR SPACE.<br/>THEIR STORY.</div></section>

    <section className="benefits-section"><div className="container benefits-grid"><div><span className="benefit-icon"><Sparkles/></span><h3>Spaces with soul</h3><p>Discover thoughtfully selected homes that bring a destination to life.</p></div><div><span className="benefit-icon"><ShieldCheck/></span><h3>Simple, secure stays</h3><p>Transparent prices and a straightforward booking experience.</p></div><div><span className="benefit-icon"><Headphones/></span><h3>Here when you need us</h3><p>Helpful support and clear information at every step of your trip.</p></div></div></section>
  </>;
}
