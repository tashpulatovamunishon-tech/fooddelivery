import { useEffect, useRef, useState } from 'react';
import { getCategory } from '../data/foods.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

const NAV_IDS = ['home', 'menu', 'popular', 'about', 'contact'];

// The app icon lives in /public so the favicon and the logo are always the same picture
const LOGO_SRC = `${import.meta.env.BASE_URL}favicon.svg`;

const Icon = ({ children, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

function Navbar({ cartCount, onCartClick, searchQuery, onSearchChange, searchResults, onAddToCart }) {
  const { lang, setLang, languages, t, tr, formatPrice } = useLanguage();
  const { user, displayName, loading: authLoading, openAuth, signOut } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isBumping, setIsBumping] = useState(false);
  const searchInputRef = useRef(null);
  const langRef = useRef(null);
  const accountRef = useRef(null);
  const progressRef = useRef(null);

  // Sticky background, scroll spy and reading progress
  useEffect(() => {
    const handleScroll = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const maxScroll = scrollHeight - clientHeight;
      setIsScrolled(window.scrollY > 20);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
      }

      let current = 'home';
      NAV_IDS.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 140) current = id;
      });
      setActiveLink(window.scrollY >= maxScroll - 4 ? 'contact' : current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart badge bump when count changes
  useEffect(() => {
    if (cartCount === 0) return undefined;
    setIsBumping(true);
    const timer = setTimeout(() => setIsBumping(false), 450);
    return () => clearTimeout(timer);
  }, [cartCount]);

  useEffect(() => {
    if (isSearchOpen) searchInputRef.current?.focus();
  }, [isSearchOpen]);

  // Escape closes overlays, clicking outside closes the language and account menus
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key !== 'Escape') return;
      setIsSearchOpen(false);
      setIsMenuOpen(false);
      setIsLangOpen(false);
      setIsAccountOpen(false);
    };
    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) setIsLangOpen(false);
      if (accountRef.current && !accountRef.current.contains(event.target)) setIsAccountOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const currentLanguage = languages.find((language) => language.code === lang);

  const toggleSearch = () => {
    setIsSearchOpen((open) => !open);
    setIsMenuOpen(false);
    setIsLangOpen(false);
  };

  const chooseLanguage = (code) => {
    setLang(code);
    setIsLangOpen(false);
  };

  const showAllResults = () => {
    setIsSearchOpen(false);
    document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openLogin = () => {
    setIsMenuOpen(false);
    openAuth('login');
  };

  const handleSignOut = async () => {
    setIsAccountOpen(false);
    setIsMenuOpen(false);
    await signOut();
  };

  const promoItems = t('promo');

  return (
    <>
      <header className={`navbar ${isScrolled || isSearchOpen ? 'navbar--scrolled' : ''}`}>
        {/* Announcement bar */}
        <div className="promo-bar" aria-hidden={isScrolled}>
          <div className="promo-bar__inner">
            <div className="promo-bar__track">
              {[0, 1].map((copy) => (
                <div className="promo-bar__group" key={copy} aria-hidden={copy === 1}>
                  {promoItems.map((item) => (
                    <span key={item}>
                      {item}
                      <i className="promo-bar__dot">✦</i>
                    </span>
                  ))}
                  {promoItems.map((item) => (
                    <span key={`${item}-again`}>
                      {item}
                      <i className="promo-bar__dot">✦</i>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container navbar__inner">
          <a href="#home" className="logo" onClick={() => setIsMenuOpen(false)}>
            <img className="logo__mark" src={LOGO_SRC} alt="" />
            <span className="logo__text">
              YUM<span className="text-accent">MA</span>
              <small className="logo__city">
                <Icon>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </Icon>
                {t('nav.city')}
              </small>
            </span>
          </a>

          <nav className={`navbar__links ${isMenuOpen ? 'is-open' : ''}`} aria-label={t('nav.menu')}>
            {NAV_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`navbar__link ${activeLink === id ? 'is-active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t(`nav.${id}`)}
              </a>
            ))}
            {!authLoading && (
              <button className="btn btn-primary navbar__mobile-login" onClick={user ? handleSignOut : openLogin}>
                {user ? `${t('nav.logout')} (${displayName})` : t('nav.login')}
              </button>
            )}
          </nav>

          <div className="navbar__actions">
            {/* Language switcher */}
            <div className={`lang-switch ${isLangOpen ? 'is-open' : ''}`} ref={langRef}>
              <button
                className="lang-switch__toggle"
                onClick={() => setIsLangOpen((open) => !open)}
                aria-label={t('nav.language')}
                aria-expanded={isLangOpen}
                aria-haspopup="listbox"
              >
                <Icon className="lang-switch__globe">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </Icon>
                <span>{currentLanguage.short}</span>
                <Icon className="lang-switch__chevron"><path d="m6 9 6 6 6-6" /></Icon>
              </button>

              <ul className="lang-switch__menu" role="listbox" aria-label={t('nav.language')}>
                {languages.map((language) => (
                  <li key={language.code}>
                    <button
                      role="option"
                      aria-selected={language.code === lang}
                      className={`lang-switch__option ${language.code === lang ? 'is-active' : ''}`}
                      onClick={() => chooseLanguage(language.code)}
                      tabIndex={isLangOpen ? 0 : -1}
                    >
                      <span className="lang-switch__code">{language.short}</span>
                      {language.label}
                      {language.code === lang && (
                        <Icon className="lang-switch__check"><path d="M20 6 9 17l-5-5" /></Icon>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={`icon-btn ${isSearchOpen ? 'is-active' : ''}`}
              onClick={toggleSearch}
              aria-label={t('nav.search')}
              aria-expanded={isSearchOpen}
            >
              {isSearchOpen ? (
                <Icon><path d="M18 6 6 18M6 6l12 12" /></Icon>
              ) : (
                <Icon><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>
              )}
            </button>

            <button
              className={`icon-btn cart-btn ${isBumping ? 'is-bumping' : ''}`}
              onClick={onCartClick}
              aria-label={t('nav.cart', cartCount)}
            >
              <Icon>
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </Icon>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            {authLoading ? (
              <span className="user-chip user-chip--loading" aria-hidden="true" />
            ) : user ? (
              <div className={`account ${isAccountOpen ? 'is-open' : ''}`} ref={accountRef}>
                <button
                  className="user-chip"
                  onClick={() => setIsAccountOpen((open) => !open)}
                  aria-label={t('auth.account')}
                  aria-expanded={isAccountOpen}
                  aria-haspopup="menu"
                >
                  <span className="user-chip__avatar">{displayName.charAt(0).toUpperCase()}</span>
                  <span className="user-chip__name">{displayName}</span>
                  <Icon className="user-chip__chevron"><path d="m6 9 6 6 6-6" /></Icon>
                </button>

                <div className="account__menu" role="menu">
                  <div className="account__head">
                    <span className="user-chip__avatar user-chip__avatar--lg">{displayName.charAt(0).toUpperCase()}</span>
                    <div>
                      <strong>{displayName}</strong>
                      <small>{user.email}</small>
                    </div>
                  </div>
                  <button className="account__logout" role="menuitem" onClick={handleSignOut} tabIndex={isAccountOpen ? 0 : -1}>
                    <Icon>
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <path d="m16 17 5-5-5-5" />
                      <path d="M21 12H9" />
                    </Icon>
                    {t('nav.logout')}
                  </button>
                </div>
              </div>
            ) : (
              <button className="btn btn-primary navbar__login" onClick={openLogin}>
                {t('nav.login')}
              </button>
            )}

            <button
              className={`hamburger ${isMenuOpen ? 'is-open' : ''}`}
              onClick={() => {
                setIsMenuOpen((open) => !open);
                setIsSearchOpen(false);
                setIsLangOpen(false);
              }}
              aria-label={t('nav.toggleMenu')}
              aria-expanded={isMenuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className={`search-panel ${isSearchOpen ? 'is-open' : ''}`}>
          <div className="container">
            <div className="search-box">
              <Icon className="search-box__icon"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && showAllResults()}
                placeholder={t('search.placeholder')}
                aria-label={t('nav.search')}
              />
              {searchQuery && (
                <button className="search-box__clear" onClick={() => onSearchChange('')} aria-label={t('search.clear')}>
                  <Icon><path d="M18 6 6 18M6 6l12 12" /></Icon>
                </button>
              )}
            </div>

            {searchQuery.trim() && (
              <div className="search-results">
                {searchResults.length === 0 ? (
                  <p className="search-results__empty">{t('search.empty', searchQuery.trim())}</p>
                ) : (
                  <>
                    {searchResults.slice(0, 5).map((food) => (
                      <div className="search-result" key={food.id}>
                        <img src={food.image} alt={tr(food.name)} />
                        <div className="search-result__info">
                          <h4>{tr(food.name)}</h4>
                          <span>
                            {tr(getCategory(food.category)?.name)} · ★ {food.rating} · {food.kcal} {t('card.kcal')}
                          </span>
                        </div>
                        <strong className="search-result__price">{formatPrice(food.price)}</strong>
                        <button
                          className="search-result__add"
                          onClick={() => onAddToCart(food)}
                          aria-label={t('search.add', tr(food.name))}
                        >
                          <Icon><path d="M12 5v14M5 12h14" /></Icon>
                        </button>
                      </div>
                    ))}
                    <button className="search-results__all" onClick={showAllResults}>
                      {t('search.viewAll', searchResults.length)}
                      <Icon><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </header>
    </>
  );
}

export default Navbar;
