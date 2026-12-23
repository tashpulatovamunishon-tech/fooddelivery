import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const AuthContext = createContext(null);

// Turns a Supabase auth error into one of our translation keys (auth.errors.*)
export const authErrorKey = (error) => {
  const code = error?.code || '';
  const message = (error?.message || '').toLowerCase();
  if (code === 'invalid_credentials' || message.includes('invalid login credentials')) return 'invalidCredentials';
  if (code === 'user_already_exists' || code === 'email_exists' || message.includes('already registered')) return 'userExists';
  if (code === 'email_not_confirmed' || message.includes('email not confirmed')) return 'emailNotConfirmed';
  if (code === 'confirmation_required') return 'confirmationOn';
  if (code.startsWith('over_') || message.includes('rate limit')) return 'rateLimit';
  if (code === 'weak_password' || message.includes('password should')) return 'weakPassword';
  if (code === 'email_address_invalid' || (message.includes('email') && message.includes('invalid'))) return 'emailInvalid';
  if (code === 'signup_disabled' || message.includes('signups not allowed')) return 'signupDisabled';
  if (error?.name === 'AuthRetryableFetchError' || message.includes('fetch')) return 'network';
  return 'generic';
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  // mode: 'login' | 'register'; intent: what to do after a successful sign-in (e.g. 'checkout')
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login', intent: null });

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setLoading(false);
    });

    // Only update state here — calling other supabase methods inside this callback can deadlock
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async ({ name, email, password }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    if (error) return { error };
    if (!data.session) {
      // The project still asks for email confirmation (or the email is taken while confirmation is on)
      if (data.user && data.user.identities?.length === 0) return { error: { code: 'user_already_exists' } };
      console.warn('[auth] Supabase email tasdiqlashni talab qilyapti: Authentication → Sign In / Providers → Email → "Confirm email" ni o\'chiring.');
      return { error: { code: 'confirmation_required' } };
    }
    return { user: data.user };
  };

  const signIn = async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? { error } : { user: data.user };
  };

  const signOut = () => supabase.auth.signOut();

  const openAuth = (mode = 'login', intent = null) => setAuthModal({ open: true, mode, intent });
  const setAuthMode = (mode) => setAuthModal((prev) => ({ ...prev, mode }));
  // Closed without signing in: forget the intent
  const closeAuth = () => setAuthModal((prev) => ({ ...prev, open: false, intent: null }));
  // Signed in: close but keep the intent so the caller (e.g. the cart) can continue
  const completeAuth = () => setAuthModal((prev) => ({ ...prev, open: false }));
  const consumeIntent = () => setAuthModal((prev) => ({ ...prev, intent: null }));

  const user = session?.user ?? null;
  const displayName = user ? user.user_metadata?.full_name?.trim() || user.email.split('@')[0] : '';

  const value = {
    session,
    user,
    displayName,
    loading,
    signUp,
    signIn,
    signOut,
    authModal,
    openAuth,
    setAuthMode,
    closeAuth,
    completeAuth,
    consumeIntent,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
