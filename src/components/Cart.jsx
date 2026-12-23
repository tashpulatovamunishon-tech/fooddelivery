import { useEffect, useState } from 'react';
import Checkout from './Checkout.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

const FREE_DELIVERY_FROM = 150000;
const DELIVERY_FEE = 12000;
const STEPS = ['cart', 'checkout', 'success'];

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

function Cart({ isOpen, onClose, items, onIncrease, onDecrease, onRemove, onClear }) {
  const { t, tr, formatPrice } = useLanguage();
  const { user, authModal, openAuth, consumeIntent } = useAuth();
  const [step, setStep] = useState('cart'); // cart -> checkout -> success
  const [order, setOrder] = useState(null);

  // Ordering needs an account: ask to sign in first, then continue automatically
  const goToCheckout = () => {
    if (user) setStep('checkout');
    else openAuth('login', 'checkout');
  };

  useEffect(() => {
    if (user && authModal.intent === 'checkout' && !authModal.open) {
      setStep('checkout');
      consumeIntent();
    }
  }, [user, authModal.intent, authModal.open]); // eslint-disable-line react-hooks/exhaustive-deps

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const progress = Math.min((subtotal / FREE_DELIVERY_FROM) * 100, 100);
  const [unlockedBefore, unlockedStrong, unlockedAfter] = t('cart.freeUnlocked');
  const [addMoreBefore, addMoreAfter] = t('cart.addMore');

  const isSuccess = step === 'success' && order;
  const isCheckout = step === 'checkout' && items.length > 0;
  const currentStep = isSuccess ? 'success' : isCheckout ? 'checkout' : 'cart';

  const handleClose = () => {
    onClose();
    // Reset the success screen after the drawer has slid away
    if (isSuccess) {
      setTimeout(() => {
        setStep('cart');
        setOrder(null);
      }, 450);
    }
  };

  const handleOrder = (details) => {
    setOrder({ number: Math.floor(100000 + Math.random() * 900000), total, ...details });
    onClear();
    setStep('success');
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => event.key === 'Escape' && handleClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const showSteps = isSuccess || items.length > 0;

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'is-open' : ''}`} onClick={handleClose} aria-hidden="true" />

      <aside className={`cart ${isOpen ? 'is-open' : ''}`} aria-label={t('cart.title')} aria-hidden={!isOpen}>
        <div className="cart__header">
          <div>
            <h3>{t('cart.title')}</h3>
            <span>{t('cart.items', itemCount)}</span>
          </div>
          <button className="icon-btn" onClick={handleClose} aria-label={t('cart.close')}>
            <Icon><path d="M18 6 6 18M6 6l12 12" /></Icon>
          </button>
        </div>

        {showSteps && (
          <ol className="cart__steps">
            {STEPS.map((name, index) => {
              const currentIndex = STEPS.indexOf(currentStep);
              const state = index < currentIndex ? 'is-done' : index === currentIndex ? 'is-current' : '';
              return (
                <li key={name} className={state} data-step={index < currentIndex ? '✓' : index + 1}>
                  {t(`checkout.steps.${name}`)}
                </li>
              );
            })}
          </ol>
        )}

        {isSuccess ? (
          <div className="cart__success">
            <span className="cart__success-icon">
              <Icon><path d="M20 6 9 17l-5-5" /></Icon>
            </span>
            <h4>{t('cart.successTitle')}</h4>
            <p>{t('cart.successText', order.number)}</p>

            <ul className="order-details">
              <li>
                <Icon>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </Icon>
                <div>
                  <small>{t('checkout.details.address')}</small>
                  {order.address}
                  {order.landmark && (
                    <small>
                      {t('checkout.details.landmark')}: {order.landmark}
                    </small>
                  )}
                </div>
              </li>
              <li>
                <Icon>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </Icon>
                <div>
                  <small>{t('checkout.details.phone')}</small>
                  {order.phone}
                </div>
              </li>
              <li>
                <Icon>
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
                </Icon>
                <div>
                  <small>{t('checkout.details.payment')}</small>
                  {order.payment === 'card'
                    ? t('checkout.details.card', order.cardBrand, order.cardLast4)
                    : t('checkout.details.cash')}
                  <small>
                    {t('cart.total')}: {formatPrice(order.total)}
                  </small>
                </div>
              </li>
              <li>
                <Icon>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </Icon>
                <div>
                  <small>{t('checkout.details.eta')}</small>
                  {t('checkout.details.etaValue')}
                </div>
              </li>
            </ul>

            <button className="btn btn-primary btn-block" onClick={handleClose}>
              {t('cart.continue')}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart__empty">
            <span className="cart__empty-icon">
              <Icon>
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </Icon>
            </span>
            <h4>{t('cart.emptyTitle')}</h4>
            <p>{t('cart.emptyText')}</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                handleClose();
                document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {t('cart.browse')}
            </button>
          </div>
        ) : isCheckout ? (
          <Checkout
            subtotal={subtotal}
            delivery={delivery}
            total={total}
            itemCount={itemCount}
            onBack={() => setStep('cart')}
            onSubmit={handleOrder}
          />
        ) : (
          <>
            <div className="cart__delivery">
              <p>
                {subtotal >= FREE_DELIVERY_FROM ? (
                  <>
                    {unlockedBefore}
                    <strong>{unlockedStrong}</strong>
                    {unlockedAfter}
                  </>
                ) : (
                  <>
                    {addMoreBefore}
                    <strong>{formatPrice(FREE_DELIVERY_FROM - subtotal)}</strong>
                    {addMoreAfter}
                  </>
                )}
              </p>
              <div className="cart__progress">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="cart__items">
              {items.map((item) => {
                const name = tr(item.name);
                return (
                  <li className="cart-item" key={item.id}>
                    <img src={item.image} alt={name} />
                    <div className="cart-item__info">
                      <h4>{name}</h4>
                      <span className="cart-item__unit">
                        {formatPrice(item.price)} / {t('cart.each')}
                      </span>
                      <div className="qty-control qty-control--sm">
                        <button onClick={() => onDecrease(item.id)} aria-label={t('card.decrease', name)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => onIncrease(item.id)} aria-label={t('card.increase', name)}>+</button>
                      </div>
                    </div>
                    <div className="cart-item__side">
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                      <button className="cart-item__remove" onClick={() => onRemove(item.id)} aria-label={t('cart.remove', name)}>
                        <Icon>
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </Icon>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cart__summary">
              <div className="cart__row">
                <span>{t('cart.subtotal')}</span>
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
              <button className="btn btn-primary btn-block btn-lg" onClick={goToCheckout}>
                {t('cart.checkout')} · {formatPrice(total)}
                <Icon><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
              </button>
              <button className="cart__clear" onClick={onClear}>
                {t('cart.clear')}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

export default Cart;
