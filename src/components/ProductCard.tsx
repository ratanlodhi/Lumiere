import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    await addToCart(product.id);
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F0EFEE]">
        <img
          src={product.images[0] || 'https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.is_new && (
            <span className="bg-[#93634A] text-white text-xs font-medium px-3 py-1 rounded-full">
              New
            </span>
          )}
          {product.is_featured && (
            <span className="bg-[#B3925F] text-white text-xs font-medium px-3 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#93634A] hover:text-white"
        >
          <ShoppingBag className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-serif text-[#050303] mb-2 group-hover:text-[#93634A] transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mb-2">
          <span className="text-xl font-medium text-[#623620]">
            ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          {product.stock_quantity < 10 && product.stock_quantity > 0 && (
            <span className="text-xs text-[#6E6D6D]">
              Only {product.stock_quantity} left
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#6E6D6D]">
          {product.metal_type && (
            <span className="bg-[#F0EFEE] px-2 py-1 rounded">
              {product.metal_type}
            </span>
          )}
          {product.gemstone && product.gemstone !== 'None' && (
            <span className="bg-[#F0EFEE] px-2 py-1 rounded">
              {product.gemstone}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
