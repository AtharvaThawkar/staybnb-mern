import { Link } from 'react-router-dom';
export default function NotFound() { return <main className="container page-spacing empty-state"><span className="eyebrow">404 · WRONG TURN</span><h1>This page wandered off.</h1><p>Let’s get you somewhere lovely.</p><Link to="/" className="button button-primary">Go home</Link></main>; }
