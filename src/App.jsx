import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Categories from './components/Categories.jsx';
import PopularFoods from './components/PopularFoods.jsx';
import Cart from './components/Cart.jsx';
import SpecialOffers from './components/SpecialOffers.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Testimonials from './components/Testimonials.jsx';
import AboutChefs from './components/AboutChefs.jsx';
import Footer from './components/Footer.jsx';
import AuthModal from './components/AuthModal.jsx';
import { categories, foods, offers, chefs, testimonials, getCategory } from './data/foods.js';
import { useLanguage } from './i18n/LanguageContext.jsx';
import './App.css';

// Search works in every language at once (uz / ru / en)
const searchIndex = new Map(
  foods.map((food) => [
    food.id,
    [
      ...Object.values(food.name),
      ...Object.values(food.description),
      ...Object.values(getCategory(food.category)?.name ?? {}),
    ]
      .join(' ')
      .toLowerCase(),
  ])
);

const matchesQuery = (food, query) => !query || searchIndex.get(food.id).includes(query);

function App() {
  const { t, tr } = useLanguage();
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedIds, setLikedIds] = useState([]);
  const [toast, setToast] = useState(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(
    () => (normalizedQuery ? foods.filter((food) => matchesQuery(food, normalizedQuery)) : []),
    [normalizedQuery]
  );

  const visibleFoods = useMemo(
    () =>
      foods.filter(
        (food) =>
          (activeCategory === 'all' || food.category === activeCategory) &&
          matchesQuery(food, normalizedQuery)
      ),
    [activeCategory, normalizedQuery]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // ---------- Cart actions ----------
  // `name` is kept as { uz, ru, en } so the cart re-translates when the language changes
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, image: item.image, quantity: 1 }];
    });
    setToast({ id: Date.now(), name: item.name });
  };

  const increaseQuantity = (id) =>
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));

  const decreaseQuantity = (id) =>
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const clearCart = () => setCart([]);

  // ---------- Filters ----------
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    if (value.trim()) setActiveCategory('all');
  };

  const handleCategorySelect = (id) => {
    setActiveCategory(id);
    setSearchQuery('');
  };

  const clearFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  const toggleLike = (id) =>
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((likedId) => likedId !== id) : [...prev, id]));

  // ---------- Effects ----------
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : '';
  }, [isCartOpen]);

  // Section reveal animations
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Living background: drifting warm lights + café doodle pattern + soft vignette */}
      <div className="page-bg" aria-hidden="true">
        <span className="page-bg__blob page-bg__blob--1" />
        <span className="page-bg__blob page-bg__blob--2" />
        <span className="page-bg__blob page-bg__blob--3" />
        <span className="page-bg__blob page-bg__blob--4" />
        <span className="page-bg__pattern" />
        <span className="page-bg__vignette" />
      </div>

      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        searchResults={searchResults}
        onAddToCart={addToCart}
      />

      <main>
        <Hero />
        <Marquee />
        <Categories
          categories={categories}
          foods={foods}
          activeCategory={activeCategory}
          onSelect={handleCategorySelect}
        />
        <PopularFoods
          foods={visibleFoods}
          activeCategory={activeCategory}
          searchQuery={searchQuery.trim()}
          cart={cart}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          onAddToCart={addToCart}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onClearFilters={clearFilters}
        />
        <SpecialOffers offers={offers} onAddToCart={addToCart} />
        <WhyChooseUs />
        <Testimonials testimonials={testimonials} />
        <AboutChefs chefs={chefs} />
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
      />

      <AuthModal />

      {toast && (
        <div className="toast" key={toast.id} role="status">
          <span className="toast__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          {t('toast.added', tr(toast.name))}
          <button className="toast__action" onClick={() => setIsCartOpen(true)}>
            {t('toast.view')}
          </button>
        </div>
      )}
    </>
  );
}

export default App;
