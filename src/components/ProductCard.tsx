import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { StarRating } from './StarRating';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
        <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-w-full max-h-full object-contain p-4"
          />
        </div>

        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[40px]">
            {product.title}
          </h3>

          <div className="flex items-center gap-1 mb-2">
            <StarRating rating={product.rating} size="sm" />
            <span className="text-xs text-gray-500">
              ({product.reviews?.length || 0})
            </span>
          </div>

          <p className="text-lg font-semibold text-gray-900">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </div>
    </Link>
  );
};
