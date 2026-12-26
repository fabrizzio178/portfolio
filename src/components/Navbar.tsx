import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { CV_URL } from '../data/links';
import { useCurrentSection } from '../hooks/useCurrentSection';

const SECTIONS = ['experience', 'projects', 'about', 'contact'] as const;

export function Navbar() {
  const { language, setLanguage, t } = useTranslation();
  const current = useCurrentSection(SECTIONS, useLocation().pathname);
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const other = language === 'es' ? 'en' : 'es';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const items = (
    <>
      {SECTIONS.map((id) => (
        <li key={id}>
          <Link
            to={{ pathname: '/', hash: id }}
            aria-current={current === id ? 'location' : undefined}
            onClick={() => setIsOpen(false)}
            className="flex min-h-11 items-center px-3"
          >
            <span className="nav-link">{t.nav[id]}</span>
          </Link>
        </li>
      ))}
      <li>
        <a
          href={CV_URL[language]}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center px-3"
        >
          <span className="nav-link">{t.nav.cv}</span>
        </a>
      </li>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-page"
      >
        {t.nav.skip}
      </a>
      <nav className="wrap flex min-h-16 items-center justify-between gap-4">
        <Link to="/" onClick={() => setIsOpen(false)} className="font-semibold tracking-tight whitespace-nowrap hover:text-accent">
          Fabrizzio Sana
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center md:flex">{items}</ul>
          <button
            type="button"
            lang={other}
            onClick={() => setLanguage(other)}
            aria-label={t.nav.switchLanguage}
            title={t.nav.switchLanguage}
            className="min-h-11 px-3 font-semibold text-accent hover:underline underline-offset-4"
          >
            {other === 'en' ? 'English' : 'Español'}
          </button>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
            className="btn border border-field md:hidden"
          >
            {t.nav.menu}
          </button>
        </div>
      </nav>

      {isOpen && (
        <ul id="mobile-menu" className="wrap border-t border-line py-2 md:hidden [&_a]:px-0">
          {items}
        </ul>
      )}
    </header>
  );
}
