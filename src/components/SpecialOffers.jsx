import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const getTimeLeft = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;
  return {
    h: Math.floor(diff / 3_600_000),
    m: Math.floor(diff / 60_000) % 60,
    s: Math.floor(diff / 1000) % 60,
  };
};

const pad = (value) => String(value).padStart(2, '0');

function SpecialOffers({ offers, onAddToCart }) {
  const { t, tr, formatPrice } = useLanguage();
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [before, highlight] = t('offers.title');

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section offers" id="offers">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">{t('offers.tag')}</span>
          <h2 className="section-title">
            {before}
            <span className="text-accent">{highlight}</span>
          </h2>
          <p className="section-subtitle">{t('offers.subtitle')}</p>
        </div>

        <div className="offers__grid reveal">
          {offers.map((offer) => {
            const savePercent = Math.round((1 - offer.price / offer.oldPrice) * 100);
            const title = tr(offer.title);
            return (
              <article className={`offer-card offer-card--${offer.variant}`} key={offer.id}>
                <img className="offer-card__bg" src={offer.image} alt={title} loading="lazy" />
                <div className="offer-card__overlay" />

                <div className="offer-card__content">
                  <span className="offer-card__badge">{tr(offer.badge)}</span>
                  <h3>{title}</h3>
                  <p>{tr(offer.description)}</p>

                  {offer.hasTimer && (
                    <div className="countdown" aria-label={t('offers.timerLabel')}>
                      {['h', 'm', 's'].map((unit) => (
                        <span className="countdown__unit" key={unit}>
                          <strong>{pad(timeLeft[unit])}</strong>
                          <small>{t(`offers.timer.${unit}`)}</small>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="offer-card__footer">
                    <div className="offer-card__price">
                      <strong>{formatPrice(offer.price)}</strong>
                      <del>{formatPrice(offer.oldPrice)}</del>
                      <span className="offer-card__save">−{savePercent}%</span>
                    </div>
                    <button
                      className="btn btn-primary"
                      onClick={() => onAddToCart({ id: offer.id, name: offer.title, price: offer.price, image: offer.image })}
                    >
                      {t('offers.grab')}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SpecialOffers;
