import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../api/products';
import type { Product } from '../types';
import { StarRating } from '../components/StarRating';
import truckIcon from '../icons/truck.svg';
import securePaymentIcon from '../icons/secure-payments.svg';
import chevronIcon from '../icons/chevron.svg';

export const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      setLoading(true);
      try {
        const data = await getProductById(parseInt(id));
        setProduct(data);
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading product details...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Product not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            ← Back to Products
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <img
                  src={product.images[selectedImage] || product.thumbnail}
                  alt={product.title}
                  className="max-w-full max-h-full object-contain p-8"
                />
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg overflow-hidden border-2 ${
                        selectedImage === index ? 'border-blue-500' : 'border-transparent'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.title} ${index + 1}`}
                        className="w-full h-full object-contain p-2"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-gray-500">{product.category}</span>
                <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded">
                  {product.availabilityStatus}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>

              <p className="text-gray-600 mb-4">{product.description}</p>

              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={product.rating} size="lg" />
                <span className="text-sm text-gray-600">
                  {product.rating.toFixed(1)} out of 5
                </span>
              </div>
              <div className="text-sm text-gray-500 mb-6">
                {product.reviews.length} {product.reviews.length === 1 ? 'review' : 'reviews'}
              </div>

              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-1">Price</div>
                <div className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-sm text-gray-500">Brand</div>
                  <div className="font-medium">{product.brand || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">SKU</div>
                  <div className="font-medium">{product.sku}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Stock</div>
                  <div className="font-medium">{product.stock} units available</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Weight</div>
                  <div className="font-medium">{product.weight}g</div>
                </div>
              </div>

              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-1">Dimensions</div>
                <div className="font-medium">
                  {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} cm
                </div>
              </div>

              {product.tags.length > 0 && (
                <div className="mb-6">
                  <div className="text-sm text-gray-500 mb-2">Tags</div>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors mb-4">
                Order Now
              </button>

              <div className="flex gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <img src={truckIcon} alt="Free Shipping" className="w-5 h-5" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src={securePaymentIcon} alt="Secure Payment" className="w-5 h-5" />
                  <span>Secure Payment</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t pt-8">
            <h2 className="text-xl font-bold mb-4">Additional Information</h2>

            <div className="border-b">
              <button
                onClick={() => toggleSection('warranty')}
                className="w-full flex justify-between items-center py-4 text-left hover:bg-gray-50 px-4"
              >
                <span className="font-medium">Warranty Information</span>
                <img 
                  src={chevronIcon} 
                  alt="Toggle" 
                  className={`w-4 h-4 transform transition-transform ${expandedSection === 'warranty' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedSection === 'warranty' && (
                <div className="px-4 pb-4 text-gray-600">
                  {product.warrantyInformation}
                </div>
              )}
            </div>

            {/* Shipping information */}
            <div className="border-b">
              <button
                onClick={() => toggleSection('shipping')}
                className="w-full flex justify-between items-center py-4 text-left hover:bg-gray-50 px-4"
              >
                <span className="font-medium">Shipping Information</span>
                <img 
                  src={chevronIcon} 
                  alt="Toggle" 
                  className={`w-4 h-4 transform transition-transform ${expandedSection === 'shipping' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedSection === 'shipping' && (
                <div className="px-4 pb-4 text-gray-600">
                  {product.shippingInformation}
                </div>
              )}
            </div>

            {/* Return policy */}
            <div className="border-b">
              <button
                onClick={() => toggleSection('return')}
                className="w-full flex justify-between items-center py-4 text-left hover:bg-gray-50 px-4"
              >
                <span className="font-medium">Return Policy</span>
                <img 
                  src={chevronIcon} 
                  alt="Toggle" 
                  className={`w-4 h-4 transform transition-transform ${expandedSection === 'return' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedSection === 'return' && (
                <div className="px-4 pb-4 text-gray-600">
                  {product.returnPolicy}
                </div>
              )}
            </div>
          </div>

          {/* Customer reviews */}
          <div className="mt-8 border-t pt-8">
            <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>

            {product.reviews.length === 0 ? (
              <p className="text-gray-500">No reviews yet</p>
            ) : (
              <div className="space-y-4">
                {product.reviews.map((review, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-medium">{review.reviewerName}</div>
                        <div className="text-sm text-gray-500">
                          {new Date(review.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </div>
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
