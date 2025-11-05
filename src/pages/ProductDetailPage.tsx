import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase, Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ArrowLeft, Minus, Plus } from 'lucide-react';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (error) throw error;
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (product) {
      await addToCart(product.id, quantity);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#93634A]" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex justify-center items-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif text-[#050303] mb-4">Product not found</h2>
          <Link to="/shop" className="text-[#93634A] hover:text-[#623620]">
            Return to shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-[#F0EFEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/shop"
          className="inline-flex items-center text-[#6E6D6D] hover:text-[#050303] mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-white rounded-lg overflow-hidden shadow-lg mb-4">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-white rounded-lg overflow-hidden shadow-md transition-all ${
                      selectedImage === index
                        ? 'ring-2 ring-[#93634A]'
                        : 'hover:ring-2 hover:ring-[#C9C1B6]'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full aspect-square object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex gap-2 mb-4">
              {product.is_new && (
                <span className="bg-[#93634A] text-white text-sm font-medium px-3 py-1 rounded-full">
                  New
                </span>
              )}
              {product.is_featured && (
                <span className="bg-[#B3925F] text-white text-sm font-medium px-3 py-1 rounded-full">
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-4xl font-serif text-[#050303] mb-4">{product.name}</h1>

            <p className="text-3xl font-medium text-[#623620] mb-6">
              ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>

            <p className="text-lg text-[#6E6D6D] leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="bg-white rounded-lg p-6 mb-8 shadow-md">
              <h3 className="text-lg font-serif text-[#050303] mb-4">Specifications</h3>
              <dl className="space-y-3">
                {product.metal_type && (
                  <>
                    <dt className="text-sm text-[#6E6D6D]">Metal Type</dt>
                    <dd className="text-base text-[#050303] font-medium">{product.metal_type}</dd>
                  </>
                )}
                {product.gemstone && product.gemstone !== 'None' && (
                  <>
                    <dt className="text-sm text-[#6E6D6D]">Gemstone</dt>
                    <dd className="text-base text-[#050303] font-medium">{product.gemstone}</dd>
                  </>
                )}
                <dt className="text-sm text-[#6E6D6D]">Availability</dt>
                <dd className="text-base text-[#050303] font-medium">
                  {product.stock_quantity > 0
                    ? `${product.stock_quantity} in stock`
                    : 'Out of stock'}
                </dd>
              </dl>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-[#C9C1B6] rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-[#F0EFEE] transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-6 font-medium text-lg">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock_quantity, quantity + 1))
                  }
                  className="p-3 hover:bg-[#F0EFEE] transition-colors"
                  disabled={quantity >= product.stock_quantity}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
                className="flex-1 flex items-center justify-center gap-2 bg-[#93634A] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#623620] transition-colors disabled:bg-[#C9C1B6] disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-5 h-5" />
                {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            <div className="bg-[#F0EFEE] rounded-lg p-6 space-y-3 text-sm text-[#6E6D6D]">
              <p>✓ Free shipping on orders over $500</p>
              <p>✓ 30-day return policy</p>
              <p>✓ Certificate of authenticity included</p>
              <p>✓ Complimentary gift wrapping</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
