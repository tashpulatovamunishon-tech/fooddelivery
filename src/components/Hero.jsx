import { useRef } from 'react';
import { heroImage, heroMacarons, heroDonut } from '../data/foods.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const AVATARS = [
  { initial: 'M', color: '#FF8A00' },
  { initial: 'J', color: '#F472B6' },
  { initial: 'A', color: '#38BDF8' },
  { initial: 'S', color: '#A3E635' },
];

const SPRINKLES = ['🍓', '☕', '🍫', '🍪', '🧁'];

function Hero() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const [before, highlight, after] = t('hero.title');

  // Spotlight that follows the cursor (updates CSS variables, no re-render)
  const handleMouseMove = (event) => {
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section className="hero" id="home" ref={sectionRef} onMouseMove={handleMouseMove}>
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="hero__blob hero__blob--one" aria-hidden="true" />
      <div className="hero__blob hero__blob--two" aria-hidden="true" />

      {SPRINKLES.map((emoji, index) => (
        <span className={`hero__sprinkle hero__sprinkle--${index + 1}`} key={emoji} aria-hidden="true">
          {emoji}
        </span>
      ))}

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            {t('hero.badge')}
          </span>

          <h1 className="hero__title">
            {before}
            <span className="hero__highlight">{highlight}</span>
            {after}
          </h1>

          <p className="hero__text">{t('hero.text')}</p>

          <div className="hero__actions">
            <button className="btn btn-primary btn-lg btn-glow" onClick={() => scrollToSection('popular')}>
              {t('hero.order')}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => scrollToSection('menu')}>
              {t('hero.explore')}
            </button>
          </div>

          <div className="hero__proof">
            <div className="hero__avatars" aria-hidden="true">
              {AVATARS.map((avatar) => (
                <span key={avatar.initial} style={{ background: avatar.color }}>
                  {avatar.initial}
                </span>
              ))}
              <span className="hero__avatars-more">+</span>
            </div>
            <div>
              <strong>12 000+</strong> {t('hero.customers')}
              <div className="hero__proof-stars" aria-hidden="true">★★★★★</div>
            </div>
          </div>

          <div className="hero__stats">
            {t('hero.stats').map((stat) => (
              <div className="hero__stat" key={stat.value}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__ring hero__ring--outer" aria-hidden="true" />
          <div className="hero__ring hero__ring--dashed" aria-hidden="true" />
          <div className="hero__orbit" aria-hidden="true">
            <span />
          </div>
          <div className="hero__plate">
            <img src={heroImage} alt={t('hero.plateAlt')} />
          </div>

          <img className="hero__mini hero__mini--one" src={heroMacarons} alt="" aria-hidden="true" />
          <img className="hero__mini hero__mini--two" src={heroDonut} alt="" aria-hidden="true" />

          <button className="hero__ticket" onClick={() => scrollToSection('offers')}>
            <span className="hero__ticket-text">
              <strong>{t('hero.ticketTitle')}</strong>
              <small>{t('hero.ticketText')}</small>
            </span>
            <span className="hero__ticket-divider" aria-hidden="true" />
            <span className="hero__ticket-discount">
              <strong>50%</strong>
              <small>{t('hero.ticketOff')}</small>
            </span>
          </button>

          <div className="hero__chip hero__chip--rating">
            <span className="hero__chip-icon">★</span>
            <div>
              <strong>{t('hero.rating')}</strong>
              <small>{t('hero.reviews')}</small>
            </div>
          </div>

          <div className="hero__chip hero__chip--delivery">
            <span className="hero__chip-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <div>
              <strong>{t('hero.deliveryTime')}</strong>
              <small>{t('hero.deliveryLabel')}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
