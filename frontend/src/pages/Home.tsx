import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchProducts } from '../store/slices/productSlice';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { products, loading } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = [
    { name: t('home.categories.men'), image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400', link: '/products?category=men' },
    { name: t('home.categories.women'), image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400', link: '/products?category=women' },
    { name: t('home.categories.kids'), image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400', link: '/products?category=kids' },
    { name: t('home.categories.accessories'), image: 'https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=400', link: '/products?category=accessories' },
  ];

  const featuredProducts = Array.isArray(products) ? products.slice(0, 8) : [];
  const trendingProducts = Array.isArray(products) ? products.slice(8, 16) : [];

  return (
    <div className="min-h-screen theme-transition" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden" style={{ background: 'linear-gradient(to right, var(--primary-600), var(--primary-800))' }}>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white max-w-2xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl mb-8">
              {t('home.hero.subtitle')}
            </p>
            <Link
              to="/products"
              className="inline-block px-8 py-3 rounded-lg font-semibold transition-colors"
              style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--primary-600)' }}
            >
              {t('home.hero.shopNow')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8 theme-transition" style={{ color: 'var(--text-primary)' }}>{t('home.shopByCategory')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={category.link} className="group">
                <div className="relative h-64 rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-all"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white text-2xl font-bold">{category.name}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 theme-transition" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold theme-transition" style={{ color: 'var(--text-primary)' }}>{t('home.featuredProducts')}</h2>
          <Link to="/products" className="font-semibold theme-transition" style={{ color: 'var(--primary-600)' }}>
            {t('home.viewAll')} →
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-lg h-96 animate-pulse theme-transition" style={{ backgroundColor: 'var(--card-bg)', boxShadow: 'var(--shadow-md)' }}>
                <div className="h-64 theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 rounded theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                  <div className="h-4 rounded w-3/4 theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                  <div className="h-4 rounded w-1/2 theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold theme-transition" style={{ color: 'var(--text-primary)' }}>{t('home.trendingNow')}</h2>
          <Link to="/products" className="font-semibold theme-transition" style={{ color: 'var(--primary-600)' }}>
            {t('home.viewAll')} →
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-lg h-96 animate-pulse theme-transition" style={{ backgroundColor: 'var(--card-bg)', boxShadow: 'var(--shadow-md)' }}>
                <div className="h-64 theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 rounded theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                  <div className="h-4 rounded w-3/4 theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                  <div className="h-4 rounded w-1/2 theme-transition" style={{ backgroundColor: 'var(--bg-tertiary)' }}></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Banner Section */}
      <section className="text-white py-16 theme-transition" style={{ backgroundColor: 'var(--primary-600)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">{t('home.banner.title')}</h2>
            <p className="text-xl mb-8">{t('home.banner.subtitle')}</p>
            <Link
              to="/signup"
              className="inline-block px-8 py-3 rounded-lg font-semibold transition-colors"
              style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--primary-600)' }}
            >
              {t('home.banner.signUp')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

// Made with Bob
