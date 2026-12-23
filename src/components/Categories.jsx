import { useLanguage } from '../i18n/LanguageContext.jsx';

function Categories({ categories, foods, activeCategory, onSelect }) {
  const { t, tr } = useLanguage();
  const [before, highlight] = t('categories.title');
  const getCount = (id) => (id === 'all' ? foods.length : foods.filter((food) => food.category === id).length);

  return (
    <section className="section categories" id="menu">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">{t('categories.tag')}</span>
          <h2 className="section-title">
            {before}
            <span className="text-accent">{highlight}</span>
          </h2>
          <p className="section-subtitle">{t('categories.subtitle')}</p>
        </div>

        <div className="categories__list reveal" role="tablist" aria-label={t('categories.label')}>
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                className={`category-card ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelect(category.id)}
              >
                <span className="category-card__img">
                  <img src={category.image} alt="" loading="lazy" />
                </span>
                <span className="category-card__name">{tr(category.name)}</span>
                <span className="category-card__count">{t('categories.count', getCount(category.id))}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;
