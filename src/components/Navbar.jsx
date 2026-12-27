import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { PROFILE, NAV_LINKS } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled
          ? 'border-[#d6cec0] bg-[#ede8df]/92 dark:border-[#302e29] dark:bg-[#171614]/92'
          : 'border-[#d6cec0]/65 bg-[#ede8df]/82 dark:border-[#302e29]/65 dark:bg-[#171614]/82'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          to="/"
          className="inline-flex items-baseline gap-1 font-serif text-xl font-medium tracking-tight text-[#35332e] dark:text-[#ddd8cd]"
        >
          <span>{PROFILE.name}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#4a6b5d] dark:bg-[#90ad9f]" aria-hidden="true" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#35332e] dark:text-[#ddd8cd]'
                    : 'text-[#676258] hover:text-[#35332e] dark:text-[#a19c91] dark:hover:text-[#ddd8cd]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive ? (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#4a6b5d] dark:bg-[#90ad9f]" />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Warm paper mode' : 'Charcoal mode'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d6cec0] bg-[#f5f1e9] text-[#5c574e] transition-colors hover:border-[#b0a797] hover:text-[#35332e] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#a19c91] dark:hover:border-[#4c4942] dark:hover:text-[#ddd8cd]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#3f5349] px-4 py-2 text-xs font-medium tracking-wide text-[#f5f1e9] transition-colors hover:bg-[#4a6b5d] sm:inline-flex dark:bg-[#ddd8cd] dark:text-[#171614] dark:hover:bg-[#90ad9f]"
          >
            <span>Say Hello</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d6cec0] bg-[#f5f1e9] text-[#35332e] md:hidden dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#ddd8cd]"
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#d6cec0] bg-[#ede8df] px-4 py-3 md:hidden dark:border-[#302e29] dark:bg-[#171614]"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#dfe7e1] text-[#3b5548] dark:bg-[#90ad9f]/15 dark:text-[#90ad9f]'
                      : 'text-[#676258] hover:bg-[#e4ddd1] dark:text-[#a19c91] dark:hover:bg-[#21201d]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
