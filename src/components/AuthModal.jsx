import { useEffect, useRef, useState } from 'react';
import { useAuth, authErrorKey } from '../auth/AuthContext.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const LOGO_SRC = `${import.meta.env.BASE_URL}favicon.svg`;
const EMPTY_FORM = { name: '', email: '', password: '', confirm: '' };

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

// Client-side checks before we call Supabase
const validate = (mode, form) => {
  if (mode === 'register' && form.name.trim().length < 2) return 'name';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return 'email';
  if (form.password.length < 6) return 'password';
  if (mode === 'register' && form.password !== form.confirm) return 'mismatch';
  return '';
};

function AuthModal() {
  const { t } = useLanguage();
  const { authModal, closeAuth, completeAuth, setAuthMode, signIn, signUp } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [errorKey, setErrorKey] = useState('');
  const [busy, setBusy] = useState(false);
  const firstInputRef = useRef(null);
  const { open, mode, intent } = authModal;
  const isRegister = mode === 'register';

  // Fresh state every time the modal opens or the tab changes (the email is kept)
  useEffect(() => {
    if (!open) return;
    setErrorKey('');
    setShowPassword(false);
    setForm((prev) => ({ ...EMPTY_FORM, email: prev.email }));
    requestAnimationFrame(() => firstInputRef.current?.focus());
  }, [open, mode]);

  // Lock page scroll and close on Escape while open
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event) => event.key === 'Escape' && !busy && closeAuth();
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  });

  if (!open) return null;

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrorKey('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const invalid = validate(mode, form);
    if (invalid) {
      setErrorKey(invalid);
      return;
    }

    setBusy(true);
    const credentials = { email: form.email.trim(), password: form.password };
    const result = isRegister
      ? await signUp({ ...credentials, name: form.name.trim() })
      : await signIn(credentials);
    setBusy(false);

    if (result.error) {
      setErrorKey(authErrorKey(result.error));
      return;
    }
    setForm(EMPTY_FORM);
    completeAuth();
  };

  const passwordInput = (field, placeholderKey, autoComplete) => (
    <div className="password-field">
      <input
        type={showPassword ? 'text' : 'password'}
        value={form[field]}
        onChange={updateField(field)}
        placeholder={t(placeholderKey)}
        autoComplete={autoComplete}
        aria-invalid={['password', 'mismatch'].includes(errorKey) ? 'true' : 'false'}
      />
      <button
        type="button"
        className="password-field__toggle"
        onClick={() => setShowPassword((shown) => !shown)}
        aria-label={showPassword ? t('auth.hide') : t('auth.show')}
        title={showPassword ? t('auth.hide') : t('auth.show')}
      >
        {showPassword ? (
          <Icon>
            <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
            <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
            <path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
            <path d="M2 2l20 20" />
          </Icon>
        ) : (
          <Icon>
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </Icon>
        )}
      </button>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={() => !busy && closeAuth()}>
      <div
        className="login-modal auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={closeAuth} disabled={busy} aria-label={t('nav.close')}>
          <Icon><path d="M18 6 6 18M6 6l12 12" /></Icon>
        </button>

        <img className="logo__mark logo__mark--lg" src={LOGO_SRC} alt="" />
        <h3 id="auth-title">{isRegister ? t('auth.registerTitle') : t('auth.loginTitle')}</h3>
        <p>{intent === 'checkout' ? t('auth.orderText') : isRegister ? t('auth.registerText') : t('auth.loginText')}</p>

        <div className="auth-tabs" role="tablist">
          {['login', 'register'].map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={mode === tab}
              className={`auth-tabs__tab ${mode === tab ? 'is-active' : ''}`}
              onClick={() => setAuthMode(tab)}
              disabled={busy}
            >
              {t(tab === 'login' ? 'auth.loginTab' : 'auth.registerTab')}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <label>
              {t('auth.name')}
              <input
                ref={firstInputRef}
                type="text"
                value={form.name}
                onChange={updateField('name')}
                placeholder={t('auth.namePh')}
                autoComplete="name"
                aria-invalid={errorKey === 'name' ? 'true' : 'false'}
              />
            </label>
          )}

          <label>
            {t('auth.email')}
            <input
              ref={isRegister ? undefined : firstInputRef}
              type="email"
              value={form.email}
              onChange={updateField('email')}
              placeholder={t('auth.emailPh')}
              autoComplete="email"
              aria-invalid={['email', 'emailInvalid', 'userExists'].includes(errorKey) ? 'true' : 'false'}
            />
          </label>

          <label>
            {t('auth.password')}
            {passwordInput('password', 'auth.passwordPh', isRegister ? 'new-password' : 'current-password')}
          </label>

          {isRegister && (
            <label>
              {t('auth.confirm')}
              {passwordInput('confirm', 'auth.confirmPh', 'new-password')}
            </label>
          )}

          {errorKey && (
            <p className="auth-alert" role="alert">
              {t(`auth.errors.${errorKey}`)}
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
            {busy && <span className="btn-spinner" aria-hidden="true" />}
            {busy ? t('auth.loading') : isRegister ? t('auth.registerBtn') : t('auth.loginBtn')}
          </button>
        </form>

        <p className="auth-switch">
          {isRegister ? t('auth.haveAccount') : t('auth.noAccount')}{' '}
          <button type="button" onClick={() => setAuthMode(isRegister ? 'login' : 'register')} disabled={busy}>
            {isRegister ? t('auth.switchToLogin') : t('auth.switchToRegister')}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;
