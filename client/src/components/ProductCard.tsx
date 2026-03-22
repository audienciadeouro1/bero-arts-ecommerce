import { Link } from 'wouter';
import { Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  id: number;
  slug: string;
  name: string;
  price: string;
  image: string;
  isLimitedEdition?: boolean;
  onAddToCart?: () => void;
  onAddToWishlist?: () => void;
  isInWishlist?: boolean;
}

export default function ProductCard({
  id,
  slug,
  name,
  price,
  image,
  isLimitedEdition,
  onAddToCart,
  onAddToWishlist,
  isInWishlist = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="group">
      {/* Product Image */}
      <div
        className="relative mb-4 overflow-hidden bg-gray-100 aspect-square"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link href={`/product/${slug}`}>
          <a className="block w-full h-full">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </a>
        </Link>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {isLimitedEdition && (
            <span className="bg-black text-white text-xs font-semibold px-3 py-1">
              Limited Edition
            </span>
          )}
        </div>

        {/* Action Buttons (on hover) */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 animate-fade-in">
            <button
              onClick={onAddToCart}
              className="flex items-center gap-2 px-4 py-2 bg-white text-black font-medium hover:bg-gray-200 transition-colors"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            <button
              onClick={onAddToWishlist}
              className={`p-2 ${
                isInWishlist
                  ? 'bg-red-500 text-white'
                  : 'bg-white text-black hover:bg-gray-200'
              } transition-colors`}
            >
              <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <Link href={`/product/${slug}`}>
        <a className="block">
          <h3 className="text-sm font-medium mb-2 hover:underline">
            {name}
          </h3>
        </a>
      </Link>

      <p className="text-lg font-semibold text-black">
        ${parseFloat(price).toFixed(2)}
      </p>
    </div>
  );
}
