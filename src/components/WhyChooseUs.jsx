import { aboutImages } from '../data/foods.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const ICONS = [
  <>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </>,
  <>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </>,
  <>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
  </>,
];

function WhyChooseUs() {
  const { t } = useLanguage();
  const [before, highlight] = t('why.title');

  return (
    <section className="section why">
      <div className="container why__inner">
        <div className="why__visual reveal">
          <img src={aboutImages.fresh} alt={t('why.imageAlt')} loading="lazy" />
          <div className="why__badge">
            <strong>100%</strong>
            <span>{t('why.badge')}</span>
          </div>
        </div>

        <div className="why__content">
          <div className="section-head section-head--left reveal">
            <span className="section-tag">{t('why.tag')}</span>
            <h2 className="section-title">
              {before}
              <span className="text-accent">{highlight}</span>
            </h2>
            <p className="section-subtitle">{t('why.subtitle')}</p>
          </div>

          <div className="why__list">
            {t('why.features').map((feature, index) => (
              <div className="feature-card reveal" key={index} style={{ '--delay': `${index * 120}ms` }}>
                <span className="feature-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {ICONS[index]}
                  </svg>
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
                <span className="feature-card__num">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
