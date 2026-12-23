import { useLanguage } from '../i18n/LanguageContext.jsx';

const StarIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" className={filled ? 'is-filled' : ''} aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

function FoodCard({ food, quantity, isLiked, onToggleLike, onAddToCart, onIncrease, onDecrease, style }) {
  const { t, tr, formatPrice, formatNumber } = useLanguage();
  const name = tr(food.name);

  return (
    <article className="food-card" style={style}>
      <div className="food-card__media">
        <img src={food.image} alt={name} loading="lazy" />
        <div className="food-card__badges">
          <span className="food-card__kcal" title={t('card.kcalHint')}>
            <svg viewBox="0 0 24 24" fill="rgba(255, 138, 0, 0.25)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
            </svg>
            {food.kcal} {t('card.kcal')}
          </span>
          {food.tag && <span className={`food-card__tag food-card__tag--${food.tag}`}>{t(`card.tags.${food.tag}`)}</span>}
        </div>

        <button
          className={`like-btn ${isLiked ? 'is-liked' : ''}`}
          onClick={() => onToggleLike(food.id)}
          aria-label={isLiked ? t('card.unlike', name) : t('card.like', name)}
          aria-pressed={isLiked}
        >
          <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>

        <span className="food-card__time">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          {food.time} {t('card.min')}
        </span>
      </div>

      <div className="food-card__body">
        <div className="food-card__rating" aria-label={t('card.rating', food.rating)}>
          <span className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon key={star} filled={star <= Math.round(food.rating)} />
            ))}
          </span>
          <strong>{food.rating}</strong>
          <span className="food-card__reviews">({formatNumber(food.reviews)})</span>
        </div>

        <h3 className="food-card__title">{name}</h3>
        <p className="food-card__desc">{tr(food.description)}</p>

        <div className="food-card__footer">
          <div className="food-card__price">{formatPrice(food.price)}</div>

          {quantity > 0 ? (
            <div className="qty-control">
              <button onClick={() => onDecrease(food.id)} aria-label={t('card.decrease', name)}>−</button>
              <span>{quantity}</span>
              <button onClick={() => onIncrease(food.id)} aria-label={t('card.increase', name)}>+</button>
            </div>
          ) : (
            <button className="add-btn" onClick={() => onAddToCart(food)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {t('card.add')}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
