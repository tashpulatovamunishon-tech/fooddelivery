import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const LOGO_SRC = `${import.meta.env.BASE_URL}favicon.svg`;

const QUICK_LINKS = [
  { href: '#home', key: 'nav.home' },
  { href: '#menu', key: 'nav.menu' },
  { href: '#popular', key: 'nav.popular' },
  { href: '#offers', key: 'footer.offers' },
  { href: '#about', key: 'nav.about' },
];

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: 'Telegram',
    href: 'https://telegram.org',
    icon: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <>
        <path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
];

const CONTACTS = [
  {
    key: 'footer.address',
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    text: '+998 73 200 00 00',
    icon: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
  },
  {
    text: 'hello@yumma.uz',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  },
  {
    key: 'footer.hours',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 700);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" className="logo">
              <img className="logo__mark" src={LOGO_SRC} alt="" />
              <span className="logo__text">
                YUM<span className="text-accent">MA</span>
              </span>
            </a>
            <p>{t('footer.about')}</p>
            <div className="footer__socials">
              {SOCIALS.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                  <Icon>{social.icon}</Icon>
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4>{t('footer.quickLinks')}</h4>
            <ul>
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{t(link.key)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>{t('footer.contact')}</h4>
            <ul className="footer__contacts">
              {CONTACTS.map((contact) => (
                <li key={contact.key ?? contact.text}>
                  <Icon>{contact.icon}</Icon>
                  {contact.key ? t(contact.key) : contact.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>{t('footer.newsletter')}</h4>
            <p className="footer__note">{t('footer.newsletterText')}</p>
            <form className="newsletter" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setStatus('idle');
                }}
                placeholder={t('footer.emailPh')}
                aria-label={t('footer.emailPh')}
              />
              <button type="submit" className="btn btn-primary">
                {t('footer.subscribe')}
              </button>
            </form>
            {status === 'error' && <span className="form-error">{t('footer.errEmail')}</span>}
            {status === 'success' && <span className="form-success">{t('footer.success')}</span>}
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">YUMMA</div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} YUMMA. {t('footer.rights')}
          </span>
          <span>{t('footer.madeWith')}</span>
        </div>
      </div>

      <button
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t('backToTop')}
        tabIndex={showTop ? 0 : -1}
      >
        <Icon><path d="m18 15-6-6-6 6" /></Icon>
      </button>
    </footer>
  );
}

export default Footer;
