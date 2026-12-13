/*
 * SiteChrome.jsx - The navigation and footer shared by the website pages (added 2026-11-23, UI
 * redesign; since the Version 2.0 redesign of 2026-12-09 the navigation is the left sidebar).
 */
import { useEffect, useState } from 'react';
import { currentUser } from './api.js';
import { Link } from './router.jsx';
import { Icon } from './Icons.jsx';
import SideNav, { Brand } from './SideNav.jsx';

export const GITHUB_URL = 'https://github.com/laviouyang/SpectralTurf';
// Version 2.0: the app is called FieldSage SI (was SpectralTurf AI; briefly "TurfSage SI" during
// development on 2026-12-06). Tagline and version label (student brief, 2026-12-09).
export const TAGLINE = 'See field problems before they spread.';
export const VERSION_LABEL = 'December 2026'; // "Version 2.0" removed from the site (2026-12-13, student)

export { Brand };

// Version 2.0 redesign (2026-12-09): the old top navigation bar is now a left sidebar on desktop
// and a bottom tab bar on phones (SideNav.jsx). Same links as before.
export function SiteNav() {
  // If a saved login is still valid, show who is logged in (bottom of the sidebar).
  const [user, setUser] = useState(null);
  useEffect(() => {
    currentUser().then(setUser);
  }, []);
  const account = user ? (
    <Link to="/app#account" className="side-user" title={`Logged in as ${user.username}`}>
      <span className="avatar" aria-hidden="true">{user.username.slice(0, 1).toUpperCase()}</span>
      <span className="side-label">{user.username}</span>
    </Link>
  ) : (
    <Link to="/login" className="side-user">
      <Icon name="user" size={20} />
      <span className="side-label">Log In</span>
    </Link>
  );
  return <SideNav account={account} ctaTo={user ? '/app' : '/login'} />;
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p className="footer-tagline">{TAGLINE}</p>
          <p className="footer-disclaimer">
            Decision support for turf teams, not an irrigation
            controller. Photo SI results are preliminary: confirm with a turf expert before treating.
            A person always makes the final call after looking at the field.
          </p>
        </div>
        <div>
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-links">
            <li><Link to="/app">Get Started</Link></li>
            <li><Link to="/#features">Features</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/sources">Sources</Link></li>
            <li><Link to="/about">About</Link></li>
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <Icon name="github" size={16} /> Source Code on GitHub
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">Data Credits</h2>
          <ul className="footer-links footer-credits">
            <li>
              Contains modified Copernicus Sentinel-2 data (
              <a href="https://dataspace.copernicus.eu/" target="_blank" rel="noreferrer">Copernicus Data Space Ecosystem</a>)
            </li>
            <li>
              Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>
            </li>
            <li>
              Field outlines and place search ©{' '}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>
              {' '}(search by <a href="https://nominatim.openstreetmap.org/" target="_blank" rel="noreferrer">Nominatim</a>)
            </li>
            <li>
              Satellite photo for drawing:{' '}
              <a href="https://www.esri.com/" target="_blank" rel="noreferrer">Esri World Imagery</a>
            </li>
            <li>
              Photo SI image features: CLIP ViT-B/32 by{' '}
              <a href="https://github.com/openai/CLIP" target="_blank" rel="noreferrer">OpenAI</a> (MIT license)
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span className="footer-version">FieldSage SI · {VERSION_LABEL}</span>
        <span>© 2026 Yuanzhi Ouyang</span>
      </div>
    </footer>
  );
}
