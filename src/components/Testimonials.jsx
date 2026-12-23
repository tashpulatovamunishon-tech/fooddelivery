import { useLanguage } from '../i18n/LanguageContext.jsx';

const AVATAR_COLORS = ['#FF8A00', '#F472B6', '#38BDF8'];

function Testimonials({ testimonials }) {
  const { t, tr } = useLanguage();
  const [before, highlight] = t('testimonials.title');

  return (
    <section className="section testimonials">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">{t('testimonials.tag')}</span>
          <h2 className="section-title">
            {before}
            <span className="text-accent">{highlight}</span>
          </h2>
          <p className="section-subtitle">{t('testimonials.subtitle')}</p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((review, index) => (
            <figure className="review-card reveal" key={review.id} style={{ '--delay': `${index * 120}ms` }}>
              <span className="review-card__quote" aria-hidden="true">“</span>
              <div className="review-card__stars" aria-label={`${review.rating}/5`}>
                {'★'.repeat(review.rating)}
              </div>
              <blockquote>{tr(review.text)}</blockquote>
              <figcaption>
                <span className="review-card__avatar" style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}>
                  {review.name.charAt(0)}
                </span>
                <span>
                  <strong>{review.name}</strong>
                  <small>
                    {tr(review.city)} · ♥ {tr(review.favourite)}
                  </small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
