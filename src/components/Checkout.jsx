import { useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

// The map opens on Fergana city centre until the customer shares their location
const FERGANA = { lat: 40.3842, lon: 71.7843 };

// OpenStreetMap embed — no API key; shows the city first, then a pin once the location is known
const buildMapSrc = (coords) => {
  const { lat, lon } = coords ?? FERGANA;
  const dLon = coords ? 0.006 : 0.05;
  const dLat = coords ? 0.0035 : 0.03;
  const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map((n) => n.toFixed(5)).join(',');
  const marker = coords ? `&marker=${lat.toFixed(5)},${lon.toFixed(5)}` : '';
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${marker}`;
};

// "901234567" -> "+998 90 123 45 67"
const formatPhone = (digits) =>
  ['+998', digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean).join(' ');

const formatCardNumber = (digits) => digits.replace(/(\d{4})(?=\d)/g, '$1 ');
const formatExpiry = (digits) => (digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits);

const detectBrand = (digits) => {
  if (digits.startsWith('8600')) return 'UZCARD';
  if (digits.startsWith('9860')) return 'HUMO';
  if (/^4/.test(digits)) return 'VISA';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'MASTERCARD';
  return '';
};

const isExpiryValid = (digits) => {
  if (digits.length !== 4) return false;
  const month = Number(digits.slice(0, 2));
  const year = 2000 + Number(digits.slice(2));
  if (month < 1 || month > 12) return false;
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
};

const validate = (form) => {
  const errors = {};
  if (form.address.trim().length < 5) errors.address = true;
  if (form.phone.length !== 9) errors.phone = true;
  if (form.payment === 'card') {
    if (form.cardNumber.length !== 16) errors.cardNumber = true;
    if (!isExpiryValid(form.cardExpiry)) errors.cardExpiry = true;
  }
  return errors;
};

const Icon = ({ children, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const Field = ({ label, optional, error, children }) => (
  <label className={`field ${error ? 'has-error' : ''}`}>
    <span className="field__label">
      {label}
      {optional && <em>({optional})</em>}
    </span>
    {children}
    {error && <span className="field__error">{error}</span>}
  </label>
);

const PAYMENT_ICONS = {
  cash: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </>
  ),
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <path d="M6 15h4" />
    </>
  ),
};

function Checkout({ subtotal, delivery, total, itemCount, onBack, onSubmit }) {
  const { t, formatPrice } = useLanguage();
  const [form, setForm] = useState({
    address: '',
    apartment: '',
    landmark: '',
    phone: '',
    payment: 'cash',
    cardNumber: '',
    cardExpiry: '',
  });
  const [location, setLocation] = useState({ status: 'idle', coords: null });
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const errors = validate(form);
  const errorText = (field) => (submitted && errors[field] ? t(`checkout.errors.${field}`) : '');
  const invalid = (field) => (submitted && errors[field] ? 'true' : 'false');

  const setField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const onText = (field) => (event) => setField(field, event.target.value);
  const onDigits = (field, max) => (event) => setField(field, event.target.value.replace(/\D/g, '').slice(0, max));

  const handlePhone = (event) => {
    const raw = event.target.value;
    const digits = raw.replace(/\D/g, '');
    const local = raw.trim().startsWith('+998') ? digits.slice(3) : digits.replace(/^998/, '');
    setField('phone', local.slice(0, 9));
  };

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setLocation({ status: 'unsupported', coords: null });
      return;
    }
    setLocation((prev) => ({ ...prev, status: 'locating' }));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setLocation({ status: 'located', coords: { lat: coords.latitude, lon: coords.longitude } }),
      () => setLocation({ status: 'error', coords: null }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }
    // Only the last 4 digits ever leave this component
    onSubmit({
      address: [form.address.trim(), form.apartment.trim()].filter(Boolean).join(', '),
      landmark: form.landmark.trim(),
      phone: formatPhone(form.phone),
      payment: form.payment,
      cardBrand: form.payment === 'card' ? detectBrand(form.cardNumber) : '',
      cardLast4: form.payment === 'card' ? form.cardNumber.slice(-4) : '',
    });
  };

  const brand = detectBrand(form.cardNumber);
  const previewNumber = formatCardNumber(form.cardNumber.padEnd(16, '•'));
  const locationMessage = {
    locating: t('checkout.locating'),
    located: t('checkout.located'),
    error: t('checkout.locateError'),
    unsupported: t('checkout.locateUnsupported'),
  }[location.status];

  return (
    <form className="checkout" onSubmit={handleSubmit} noValidate ref={formRef}>
      <div className="checkout__body">
        <button type="button" className="checkout__back" onClick={onBack}>
          <Icon><path d="M19 12H5M11 18l-6-6 6-6" /></Icon>
          {t('checkout.back')}
        </button>

        <div>
          <h4 className="checkout__title">{t('checkout.title')}</h4>
          <p className="checkout__subtitle">{t('checkout.subtitle')}</p>
        </div>

        {/* ---------- Where ---------- */}
        <section className="checkout__section">
          <h5 className="checkout__section-title">
            <Icon>
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </Icon>
            {t('checkout.where')}
          </h5>

          <div className="map-box">
            <iframe title={t('checkout.mapLabel')} src={buildMapSrc(location.coords)} loading="lazy" referrerPolicy="no-referrer" />
            <button type="button" className="map-box__locate" onClick={locate} disabled={location.status === 'locating'}>
              <Icon className={location.status === 'locating' ? 'is-spinning' : ''}>
                <circle cx="12" cy="12" r="7" />
                <circle cx="12" cy="12" r="2.5" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              </Icon>
              {location.status === 'locating' ? t('checkout.locating') : t('checkout.locate')}
            </button>
          </div>
          {locationMessage && location.status !== 'locating' && (
            <p className={`map-status ${location.status === 'located' ? 'is-ok' : 'is-error'}`} role="status">
              {location.status === 'located' ? '✓ ' : ''}
              {locationMessage}
              {location.coords && (
                <small>
                  {location.coords.lat.toFixed(5)}, {location.coords.lon.toFixed(5)}
                </small>
              )}
            </p>
          )}

          <Field label={t('checkout.address')} error={errorText('address')}>
            <input
              type="text"
              value={form.address}
              onChange={onText('address')}
              placeholder={t('checkout.addressPh')}
              autoComplete="street-address"
              aria-invalid={invalid('address')}
            />
          </Field>

          <div className="field-row">
            <Field label={t('checkout.apartment')} optional={t('checkout.optional')}>
              <input type="text" value={form.apartment} onChange={onText('apartment')} placeholder={t('checkout.apartmentPh')} />
            </Field>
            <Field label={t('checkout.landmark')} optional={t('checkout.optional')}>
              <input type="text" value={form.landmark} onChange={onText('landmark')} placeholder={t('checkout.landmarkPh')} />
            </Field>
          </div>

          <Field label={t('checkout.phone')} error={errorText('phone')}>
            <input
              type="tel"
              inputMode="numeric"
              value={formatPhone(form.phone)}
              onChange={handlePhone}
              autoComplete="tel"
              aria-invalid={invalid('phone')}
            />
          </Field>
        </section>

        {/* ---------- Payment ---------- */}
        <section className="checkout__section">
          <h5 className="checkout__section-title">
            <Icon>{PAYMENT_ICONS.card}</Icon>
            {t('checkout.payment')}
          </h5>

          <div className="pay-options" role="radiogroup" aria-label={t('checkout.payment')}>
            {['cash', 'card'].map((method) => (
              <label key={method} className={`pay-option ${form.payment === method ? 'is-active' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={form.payment === method}
                  onChange={() => setField('payment', method)}
                />
                <span className="pay-option__icon">
                  <Icon>{PAYMENT_ICONS[method]}</Icon>
                </span>
                <span>
                  <strong>{t(`checkout.${method}`)}</strong>
                  <small>{t(`checkout.${method}Hint`)}</small>
                </span>
                <span className="pay-option__check" aria-hidden="true" />
              </label>
            ))}
          </div>

          {form.payment === 'card' && (
            <div className="card-form">
              <div className="card-preview" aria-hidden="true">
                <div className="card-preview__top">
                  <span className="card-preview__chip" />
                  <span className="card-preview__brand">{brand || 'YUMMA PAY'}</span>
                </div>
                <div className="card-preview__number">{previewNumber}</div>
                <div className="card-preview__bottom">
                  <span>{t('checkout.cardExpiry')}</span>
                  <strong>{formatExpiry(form.cardExpiry) || 'MM/YY'}</strong>
                </div>
              </div>

              <div className="field-row field-row--card">
                <Field label={t('checkout.cardNumber')} error={errorText('cardNumber')}>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatCardNumber(form.cardNumber)}
                    onChange={onDigits('cardNumber', 16)}
                    placeholder="8600 0000 0000 0000"
                    autoComplete="cc-number"
                    aria-invalid={invalid('cardNumber')}
                  />
                </Field>
                <Field label={t('checkout.cardExpiry')} error={errorText('cardExpiry')}>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatExpiry(form.cardExpiry)}
                    onChange={onDigits('cardExpiry', 4)}
                    placeholder="MM/YY"
                    autoComplete="cc-exp"
                    aria-invalid={invalid('cardExpiry')}
                  />
                </Field>
              </div>
              <p className="card-form__safe">{t('checkout.cardSafe')}</p>
            </div>
          )}
        </section>
      </div>

      <div className="checkout__footer">
        <div className="cart__row">
          <span>
            {t('cart.subtotal')} · {t('cart.items', itemCount)}
          </span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="cart__row">
          <span>{t('cart.delivery')}</span>
          <span>{delivery === 0 ? t('cart.free') : formatPrice(delivery)}</span>
        </div>
        <div className="cart__row cart__row--total">
          <span>{t('cart.total')}</span>
          <span>{formatPrice(total)}</span>
        </div>
        <button type="submit" className="btn btn-primary btn-block btn-lg">
          {t('checkout.confirm')} · {formatPrice(total)}
        </button>
      </div>
    </form>
  );
}

export default Checkout;
