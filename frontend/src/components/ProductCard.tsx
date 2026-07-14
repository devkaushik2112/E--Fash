import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { addToWishlistAsync, removeFromWishlistAsync } from '../store/slices/wishlistSlice';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const isInWishlist = wishlistItems.some((item) => item._id === product._id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error(t('messages.loginRequired'));
      navigate('/login');
      return;
    }
    
    if (isInWishlist) {
      dispatch(removeFromWishlistAsync(product._id));
    } else {
      dispatch(addToWishlistAsync(product));
    }
  };

  const discountedPrice = product.price * (1 - product.discount / 100);
  const isOutOfStock = product.stock === 0 || product.status === 'inactive';

  return (
    <Link to={`/product/${product._id}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="rounded-lg overflow-hidden cursor-pointer group relative theme-transition"
        style={{ backgroundColor: 'var(--card-bg)', boxShadow: 'var(--shadow-md)' }}
      >
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-10 rounded-full p-2 hover:scale-110 transition-transform theme-transition"
          style={{ backgroundColor: 'var(--card-bg)', boxShadow: 'var(--shadow-md)' }}
        >
          <svg
            className={`w-5 h-5 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
            fill={isInWishlist ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Out of Stock Badge */}
        {isOutOfStock ? (
          <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
            {t('products.outOfStock')}
          </div>
        ) : product.discount > 0 ? (
          <div className="absolute top-3 left-3 text-white px-2 py-1 rounded text-xs font-semibold" style={{ backgroundColor: 'var(--primary-600)' }}>
            {product.discount}% {t('products.off')}
          </div>
        ) : null}

        {/* Product Image */}
        <div className="relative h-64 overflow-hidden theme-transition" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <img
            src={product.images[0]}
            alt={product.name}
            className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ${
              isOutOfStock ? 'opacity-50' : ''
            }`}
          />
        </div>

        {/* Product Details */}
        <div className="p-4">
          <h3 className="text-sm font-semibold mb-1 line-clamp-1 theme-transition" style={{ color: 'var(--text-primary)' }}>
            {product.brand}
          </h3>
          <p className="text-sm mb-2 line-clamp-2 theme-transition" style={{ color: 'var(--text-secondary)' }}>{product.name}</p>

          {/* Price */}
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-lg font-bold theme-transition" style={{ color: 'var(--text-primary)' }}>
              ₹{discountedPrice.toFixed(0)}
            </span>
            {product.discount > 0 && (
              <>
                <span className="text-sm line-through theme-transition" style={{ color: 'var(--text-tertiary)' }}>
                  ₹{product.price.toFixed(0)}
                </span>
                <span className="text-sm font-semibold" style={{ color: 'var(--success)' }}>
                  ({product.discount}% OFF)
                </span>
              </>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-1">
            <div className="flex items-center text-white px-2 py-0.5 rounded text-xs font-semibold" style={{ backgroundColor: 'var(--success)' }}>
              <span>{product.rating.toFixed(1)}</span>
              <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <span className="text-xs theme-transition" style={{ color: 'var(--text-tertiary)' }}>({product.reviews.length})</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;

// Made with Bob
