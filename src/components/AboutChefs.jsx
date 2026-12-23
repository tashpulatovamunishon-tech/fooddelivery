import { aboutImages } from '../data/foods.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function AboutChefs({ chefs }) {
  const { t, tr } = useLanguage();
  const [before, highlight] = t('about.title');
  const [chefsBefore, chefsHighlight] = t('about.chefsTitle');

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__intro">
          <div className="about__images reveal">
            <img className="about__img-main" src={aboutImages.main} alt={t('about.mainAlt')} loading="lazy" />
            <img className="about__img-small" src={aboutImages.secondary} alt={t('about.smallAlt')} loading="lazy" />
            <div className="about__experience">
              <strong>10+</strong>
              <span>{t('about.experience')}</span>
            </div>
          </div>

          <div className="about__text reveal">
            <span className="section-tag">{t('about.tag')}</span>
            <h2 className="section-title">
              {before}
              <span className="text-accent">{highlight}</span>
            </h2>
            <p className="section-subtitle">{t('about.text')}</p>
            <div className="about__stats">
              {t('about.stats').map((stat) => (
                <div key={stat.value}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="section-head reveal chefs__head">
          <span className="section-tag">{t('about.chefsTag')}</span>
          <h2 className="section-title">
            {chefsBefore}
            <span className="text-accent">{chefsHighlight}</span>
          </h2>
          <p className="section-subtitle">{t('about.chefsSubtitle')}</p>
        </div>

        <div className="chefs__grid">
          {chefs.map((chef, index) => (
            <article className="chef-card reveal" key={chef.id} style={{ '--delay': `${index * 120}ms` }}>
              <div className="chef-card__photo">
                <img src={chef.image} alt={`${chef.name}, ${tr(chef.role)}`} loading="lazy" />
                <span className="chef-card__role">{tr(chef.role)}</span>
              </div>
              <div className="chef-card__body">
                <h3>{chef.name}</h3>
                <p>{tr(chef.bio)}</p>
                <div className="chef-card__meta">
                  <span>
                    <small>{t('about.specialty')}</small>
                    {tr(chef.specialty)}
                  </span>
                  <span>
                    <small>{t('about.experienceLabel')}</small>
                    {tr(chef.experience)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutChefs;
