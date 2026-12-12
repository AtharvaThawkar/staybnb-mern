import { Link } from 'react-router-dom';
export default function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><div><Link to="/" className="brand footer-brand"><span className="brand-mark">s</span><span>staybnb</span></Link><p>Find a place that feels like yours.</p></div><div className="footer-links"><Link to="/explore">Explore stays</Link><Link to="/host">Become a host</Link><a href="https://www.mongodb.com/atlas/database" target="_blank" rel="noreferrer">Built with MongoDB</a></div><span className="copyright">© {new Date().getFullYear()} Staybnb demo</span></div></footer>;
}
