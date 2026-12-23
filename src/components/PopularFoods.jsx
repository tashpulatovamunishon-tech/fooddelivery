import FoodCard from './FoodCard.jsx';
import { getCategory } from '../data/foods.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function PopularFoods({
  foods,
  activeCategory,
  searchQuery,
  cart,
  likedIds,
  onToggleLike,
  onAddToCart,
  onIncrease,
  onDecrease,
  onClearFilters,
}) {
  const { t, tr } = useLanguage();
  const [before, highlight] = t('popular.title');
  const getQuantity = (id) => cart.find((item) => item.id === id)?.quantity ?? 0;
  const isFiltered = activeCategory !== 'all' || searchQuery;

  return (
    <section className="section popular" id="popular">
      <div className="container">
        <div className="popular__head reveal">
          <div>
            <span className="section-tag">{t('popular.tag')}</span>
            <h2 className="section-title">
              {before}
              <span className="text-accent">{highlight}</span>
            </h2>
          </div>

          <div className="popular__meta">
            <p>
              <strong>{t('popular.items', foods.length)}</strong>
              {activeCategory !== 'all' && <> · {tr(getCategory(activeCategory)?.name)}</>}
              {searchQuery && <> · {t('popular.forQuery', searchQuery)}</>}
            </p>
            {isFiltered && (
              <button className="filter-chip" onClick={onClearFilters}>
                {t('popular.clear')}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {foods.length > 0 ? (
          <div className="food-grid" key={`${activeCategory}|${searchQuery}`}>
            {foods.map((food, index) => (
              <FoodCard
                key={food.id}
                food={food}
                quantity={getQuantity(food.id)}
                isLiked={likedIds.includes(food.id)}
                onToggleLike={onToggleLike}
                onAddToCart={onAddToCart}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state__icon">🍰</span>
            <h3>{t('popular.emptyTitle')}</h3>
            <p>{t('popular.emptyText')}</p>
            <button className="btn btn-primary" onClick={onClearFilters}>
              {t('popular.showAll')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default PopularFoods;
