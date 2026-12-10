/*
 * SideNav.jsx - Version 2.0 redesign (2026-12-09): the left sidebar used by every page.
 *
 * Desktop: a dark sidebar on the left with the logo at the top, icons + labels for each page
 * (and, inside the app, each tool tab), and the account at the bottom.
 * Phones (760 px and narrower): a slim top bar with the logo and the account, and the main
 * links become a tab bar at the bottom of the screen.
 *
 * Layout only: the links go to the same pages as the old top navigation, and the app's tool
 * buttons switch the same tabs as before (App.jsx still owns all of that state).
 */
import { Link, useLocation } from './router.jsx';
import { Icon, Logo } from './Icons.jsx';

// The website's pages. "phone: false" = not in the phone tab bar (there is only room for 5).
export const SITE_LINKS = [
  { to: '/', label: 'Home', icon: 'home', phone: true },
  { to: '/#features', label: 'Features', icon: 'grid', phone: false },
  { to: '/how-it-works', label: 'How It Works', icon: 'help', phone: true },
  { to: '/sources', label: 'Sources', icon: 'book', phone: true },
  { to: '/about', label: 'About', icon: 'info', phone: true },
];

export function Brand({ size = 32 }) {
  return (
    <Link to="/" className="brand" aria-label="FieldSage SI home">
      <Logo size={size} />
      <span className="brand-name">FieldSage SI</span>
    </Link>
  );
}

/*
 * tools (app only): [{ id, label, icon, selected, onSelect, locked, dot }] - shown as tabs.
 * account: what goes at the bottom (a link, or the account menu inside the app).
 * appLink: true on website pages, to show the "Start an Inspection" button (it goes to ctaTo:
 * the login page, or straight to the app when someone is logged in).
 */
export default function SideNav({ tools = null, account = null, appLink = true, ctaTo = '/login' }) {
  const { path, hash } = useLocation();
  const isCurrent = (to) => {
    const [p, h] = to.split('#');
    if (h) return path === p && hash === `#${h}`;
    return path === p && !(p === '/' && hash === '#features');
  };

  return (
    <>
      {/* Phones only: slim top bar (the account button is placed into it by CSS). */}
      <header className="mobile-top">
        <Brand size={28} />
      </header>

      <aside className={`side-nav ${tools ? 'side-nav-app' : 'side-nav-site'}`} aria-label="Main">
        <div className="side-brand">
          <Brand size={34} />
        </div>

        {tools && (
          <div className="side-group">
            <p className="side-heading">Tools</p>
            <div className="side-links side-tools" role="tablist" aria-label="Tools" aria-orientation="vertical">
              {tools.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={t.selected}
                  aria-controls={`tabpanel-${t.id}`}
                  className="side-link"
                  onClick={t.onSelect}
                >
                  <Icon name={t.icon} size={20} />
                  <span className="side-label">{t.label}</span>
                  {t.locked && <span className="tab-lock" title="Needs an account" aria-label="needs an account">🔒</span>}
                  {t.dot && <span className="tab-dot" title="Ready for this field" />}
                </button>
              ))}
              {/* Phones: the Home link sits in the tab bar next to the tools. */}
              <Link to="/" className="side-link phone-only">
                <Icon name="home" size={20} />
                <span className="side-label">Home</span>
              </Link>
            </div>
          </div>
        )}

        <nav className={`side-group ${tools ? 'side-site-in-app' : ''}`} aria-label="Website">
          {tools && <p className="side-heading">Website</p>}
          <div className="side-links">
            {SITE_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`side-link ${l.phone ? '' : 'desktop-only'}`}
                aria-current={isCurrent(l.to) ? 'page' : undefined}
              >
                <Icon name={l.icon} size={20} />
                <span className="side-label">{l.label}</span>
              </Link>
            ))}
            {appLink && (
              <Link to={ctaTo} className="side-link phone-only" aria-current={path === '/app' ? 'page' : undefined}>
                <Icon name="target" size={20} />
                <span className="side-label">App</span>
              </Link>
            )}
          </div>
        </nav>

        {appLink && (
          <div className="side-cta">
            <Link to={ctaTo} className="btn btn-primary btn-block">
              <Icon name="target" size={18} /> Start an Inspection
            </Link>
          </div>
        )}

        <div className="side-account">{account}</div>
      </aside>
    </>
  );
}
