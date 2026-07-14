import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { logout } from '../store/slices/authSlice';
import { useTheme } from '../contexts/ThemeContext';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="theme-transition sticky top-0 z-50 shadow-md" style={{ backgroundColor: 'var(--navbar-bg)', color: 'var(--text-primary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold"
              style={{ color: 'var(--primary-600)' }}
            >
              {t('nav.logo')}
            </motion.div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('nav.search')}
                className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 theme-transition"
                style={{
                  backgroundColor: 'var(--input-bg)',
                  border: '1px solid var(--input-border)',
                  color: 'var(--text-primary)'
                }}
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 theme-transition"
                style={{ color: 'var(--text-tertiary)' }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <LanguageSelector />
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-transition p-2 rounded-lg hover:bg-opacity-10"
              style={{ color: 'var(--text-primary)' }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>

            {isAuthenticated ? (
              <>
                <div className="relative group">
                  <button className="flex items-center space-x-1 theme-transition" style={{ color: 'var(--text-primary)' }}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="hidden lg:block">{user?.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-2 hidden group-hover:block theme-transition" style={{ backgroundColor: 'var(--card-bg)' }}>
                    <Link to="/profile" className="block px-4 py-2 theme-transition" style={{ color: 'var(--text-primary)' }}>
                      {t('nav.profile')}
                    </Link>
                    <Link to="/orders" className="block px-4 py-2 theme-transition" style={{ color: 'var(--text-primary)' }}>
                      {t('nav.orders')}
                    </Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin" className="block px-4 py-2 theme-transition" style={{ color: 'var(--text-primary)' }}>
                        {t('nav.adminDashboard')}
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 theme-transition"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {t('nav.logout')}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <Link to="/login" className="font-medium theme-transition" style={{ color: 'var(--text-primary)' }}>
                {t('nav.login')}
              </Link>
            )}

            <Link to="/wishlist" className="relative theme-transition" style={{ color: 'var(--text-primary)' }}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: 'var(--primary-600)' }}>
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative theme-transition" style={{ color: 'var(--text-primary)' }}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" style={{ backgroundColor: 'var(--primary-600)' }}>
                  {cartItems.length}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="md:hidden pb-3">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('nav.searchMobile')}
              className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 theme-transition"
              style={{
                backgroundColor: 'var(--input-bg)',
                border: '1px solid var(--input-border)',
                color: 'var(--text-primary)'
              }}
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 theme-transition"
              style={{ color: 'var(--text-tertiary)' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </form>
      </div>

      {/* Categories Bar */}
      <div className="theme-transition" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-primary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto scrollbar-hide py-3">
            <Link to="/products?category=men" className="text-sm font-medium whitespace-nowrap theme-transition" style={{ color: 'var(--text-primary)' }}>
              {t('nav.men')}
            </Link>
            <Link to="/products?category=women" className="text-sm font-medium whitespace-nowrap theme-transition" style={{ color: 'var(--text-primary)' }}>
              {t('nav.women')}
            </Link>
            <Link to="/products?category=kids" className="text-sm font-medium whitespace-nowrap theme-transition" style={{ color: 'var(--text-primary)' }}>
              {t('nav.kids')}
            </Link>
            <Link to="/products?category=accessories" className="text-sm font-medium whitespace-nowrap theme-transition" style={{ color: 'var(--text-primary)' }}>
              {t('nav.accessories')}
            </Link>
            <Link to="/products?category=footwear" className="text-sm font-medium whitespace-nowrap theme-transition" style={{ color: 'var(--text-primary)' }}>
              {t('nav.footwear')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// Made with Bob
