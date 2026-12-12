import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Heart, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const signOut = () => { logout(); close(); navigate('/'); };
  return <header className="site-header">
    <div className="nav-shell">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark">s</span><span>staybnb</span></Link>
      <nav className={`main-nav ${open ? 'is-open' : ''}`}>
        <NavLink to="/explore" onClick={close}>Explore stays</NavLink>
        {user && <NavLink to="/saved" onClick={close}>Saved stays</NavLink>}
        {user && <NavLink to="/trips" onClick={close}>My trips</NavLink>}
        {user && <NavLink to="/host" onClick={close}>Host dashboard</NavLink>}
        {!user && <NavLink to="/login" onClick={close}>Log in</NavLink>}
        {!user && <Link className="nav-signup" to="/register" onClick={close}>Sign up</Link>}
        {user && <button className="nav-user" onClick={signOut}><span className="avatar-mini">{user.name?.charAt(0)?.toUpperCase()}</span><span>{user.name.split(' ')[0]}</span><LogOut size={15}/></button>}
      </nav>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}
