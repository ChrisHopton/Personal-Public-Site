import type { PropsWithChildren } from 'react';
import { NavLink } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ children }: PropsWithChildren) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="shell page-shell header-inner">
          <NavLink to="/" className="brand-mark">
            <span className="brand-kicker">Portfolio</span>
            <span className="brand-name">Chris Hopton</span>
          </NavLink>

          <nav className="main-nav" aria-label="Primary">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="site-main">
        <div className="shell page-shell">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="shell page-shell footer-inner">
          <p>Built with React, Vite, and MDX for flexible project storytelling.</p>
          <p>Designed to stay easy to update as projects and assets grow.</p>
        </div>
      </footer>
    </div>
  );
}

