import { useLanguage } from '../i18n/LanguageContext.jsx';

// Two crossing, endlessly scrolling ribbons with menu words
function Marquee() {
  const { t } = useLanguage();
  const words = t('marquee');

  const renderTrack = (reverse) => (
    <div className={`marquee__track ${reverse ? 'marquee__track--reverse' : ''}`}>
      {[0, 1].map((copy) => (
        <div className="marquee__group" key={copy} aria-hidden={copy === 1}>
          {words.concat(words).map((word, index) => (
            <span key={`${word}-${index}`}>
              {word}
              <i>✦</i>
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__band marquee__band--dark">{renderTrack(true)}</div>
      <div className="marquee__band marquee__band--accent">{renderTrack(false)}</div>
    </div>
  );
}

export default Marquee;
