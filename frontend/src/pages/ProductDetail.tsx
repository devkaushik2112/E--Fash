import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchProductById } from '../store/slices/productSlice';
import { addToCartAsync } from '../store/slices/cartSlice';
import { addToWishlistAsync, removeFromWishlistAsync } from '../store/slices/wishlistSlice';
import { setBuyNowCheckout } from '../store/slices/checkoutSlice';

const ProductDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentProduct: product, loading } = useAppSelector((state) => state.products);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || '');
    }
  }, [product]);

  const isInWishlist = product ? wishlistItems.some((item) => item._id === product._id) : false;

  const handleWishlistToggle = () => {
    if (!product) return;
    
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

  const handleAddToCart = () => {
    if (!product) return;
    
    if (!isAuthenticated) {
      toast.error(t('messages.loginToCart'));
      navigate('/login');
      return;
    }
    
    if (!selectedSize || !selectedColor) {
      toast.warning(t('messages.selectSizeColor'));
      return;
    }
    
    dispatch(addToCartAsync({ product, size: selectedSize, color: selectedColor }));
  };

  const handleBuyNow = () => {
    if (!product) return;
    
    if (!isAuthenticated) {
      toast.error(t('messages.loginToContinue'));
      navigate('/login');
      return;
    }
    
    if (!selectedSize || !selectedColor) {
      toast.warning(t('messages.selectSizeColor'));
      return;
    }
    
    dispatch(setBuyNowCheckout({
      product,
      quantity,
      size: selectedSize,
      color: selectedColor,
    }));
    
    navigate('/checkout');
  };

  if (loading || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const discountedPrice = product.price * (1 - product.discount / 100);
  const isOutOfStock = product.stock === 0 || product.status === 'inactive';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Images */}
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4"
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-[500px] object-cover rounded-lg"
                />
              </motion.div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`border-2 rounded-lg overflow-hidden ${
                      selectedImage === index ? 'border-primary-600' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{product.brand}</p>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded text-sm font-semibold">
                  <span>{product.rating.toFixed(1)}</span>
                  <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span className="text-gray-600">({product.reviews.length} {t('productDetail.reviews')})</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-gray-900">₹{discountedPrice.toFixed(0)}</span>
                  {product.discount > 0 && (
                    <>
                      <span className="text-xl text-gray-500 line-through">₹{product.price.toFixed(0)}</span>
                      <span className="text-lg text-green-600 font-semibold">({product.discount}% OFF)</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{t('productDetail.inclusiveTax')}</p>
                {isOutOfStock && (
                  <div className="mt-2 inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {t('productDetail.outOfStock')}
                  </div>
                )}
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">{t('productDetail.selectSize').toUpperCase()}</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border-2 rounded-lg font-medium ${
                        selectedSize === size
                          ? 'border-primary-600 bg-primary-50 text-primary-600'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">{t('productDetail.selectColor').toUpperCase()}</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border-2 rounded-lg font-medium capitalize ${
                        selectedColor === color
                          ? 'border-primary-600 bg-primary-50 text-primary-600'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                    isOutOfStock
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-white border-2 border-primary-600 text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  {isOutOfStock ? t('productDetail.outOfStock').toUpperCase() : t('productDetail.addToCart').toUpperCase()}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                    isOutOfStock
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {isOutOfStock ? t('productDetail.outOfStock').toUpperCase() : t('productDetail.buyNow').toUpperCase()}
                </button>
                <button
                  onClick={handleWishlistToggle}
                  className="px-4 border-2 border-gray-300 rounded-lg hover:border-primary-600 transition-colors"
                >
                  <svg
                    className={`w-6 h-6 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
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
              </div>

              {/* Product Details */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('productDetail.productDetails')}</h3>
                <p className="text-gray-700 mb-4">{product.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-medium text-gray-900 w-32">{t('productDetail.material')}:</span>
                    <span className="text-gray-700">{product.material}</span>
                  </div>
                  <div className="flex">
                    <span className="font-medium text-gray-900 w-32">{t('products.category')}:</span>
                    <span className="text-gray-700 capitalize">{product.category}</span>
                  </div>
                  <div className="flex">
                    <span className="font-medium text-gray-900 w-32">{t('admin.stock')}:</span>
                    <span className="text-gray-700">{product.stock} {t('productDetail.itemsAvailable')}</span>
                  </div>
                </div>
              </div>

              {/* Care Instructions */}
              <div className="border-t pt-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('productDetail.careInstructions')}</h3>
                <p className="text-gray-700 text-sm">{product.careInstructions}</p>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="border-t p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('productDetail.customerReviews')}</h2>
            {product.reviews.length > 0 ? (
              <div className="space-y-6">
                {product.reviews.map((review) => (
                  <div key={review._id} className="border-b pb-6">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                        <span>{review.rating}</span>
                        <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                      <span className="font-medium text-gray-900">{review.user.name}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">{t('productDetail.noReviews')}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

// Made with Bob
