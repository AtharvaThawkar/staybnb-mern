import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ListingDetails from './pages/ListingDetails';
import Auth from './pages/Auth';
import Trips from './pages/Trips';
import Saved from './pages/Saved';
import HostDashboard from './pages/HostDashboard';
import CreateListing from './pages/CreateListing';
import NotFound from './pages/NotFound';
import './styles.css';
function ScrollToTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0); }, [pathname]); return null; }
function Shell() { const location = useLocation(); const authPage = ['/login', '/register'].includes(location.pathname); return <><ScrollToTop/>{!authPage && <Navbar/>}<Routes><Route path="/" element={<Home/>}/><Route path="/explore" element={<Explore/>}/><Route path="/listing/:id" element={<ListingDetails/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/saved" element={<ProtectedRoute><Saved/></ProtectedRoute>}/><Route path="/trips" element={<ProtectedRoute><Trips/></ProtectedRoute>}/><Route path="/host" element={<ProtectedRoute><HostDashboard/></ProtectedRoute>}/><Route path="/host/new" element={<ProtectedRoute><CreateListing/></ProtectedRoute>}/><Route path="*" element={<NotFound/>}/></Routes>{!authPage && <Footer/>}</>; }
export default function App() { return <BrowserRouter><AuthProvider><Shell/></AuthProvider></BrowserRouter>; }
