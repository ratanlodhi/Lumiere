import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, loading } = useCart();

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#93634A]" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-[#F0EFEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <ShoppingBag className="w-20 h-20 text-[#C9C1B6] mx-auto mb-6" />
            <h1 className="text-3xl font-serif text-[#050303] mb-4">Your cart is empty</h1>
            <p className="text-lg text-[#6E6D6D] mb-8">
              Discover our exquisite collection of fine jewelry
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center px-8 py-4 bg-[#93634A] text-white font-medium rounded-lg hover:bg-[#623620] transition-colors"
            >
              Start Shopping
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-[#F0EFEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-serif text-[#050303] mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md p-6 flex flex-col sm:flex-row gap-6"
              >
                <Link to={`/product/${item.product.slug}`} className="flex-shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full sm:w-32 h-32 object-cover rounded-lg"
                  />
                </Link>

                <div className="flex-1">
                  <Link to={`/product/${item.product.slug}`}>
                    <h3 className="text-xl font-serif text-[#050303] mb-2 hover:text-[#93634A] transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-2 mb-3 text-sm text-[#6E6D6D]">
                    {item.product.metal_type && (
                      <span className="bg-[#F0EFEE] px-2 py-1 rounded">
                        {item.product.metal_type}
                      </span>
                    )}
                    {item.product.gemstone && item.product.gemstone !== 'None' && (
                      <span className="bg-[#F0EFEE] px-2 py-1 rounded">
                        {item.product.gemstone}
                      </span>
                    )}
                  </div>

                  <p className="text-2xl font-medium text-[#623620] mb-4">
                    ${item.product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-[#C9C1B6] rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-[#F0EFEE] transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-[#F0EFEE] transition-colors"
                        disabled={item.quantity >= item.product.stock_quantity}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-[#6E6D6D] hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-serif text-[#050303] mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-[#6E6D6D]">
                  <span>Subtotal</span>
                  <span>${cartTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-[#6E6D6D]">
                  <span>Shipping</span>
                  <span>{cartTotal >= 500 ? 'FREE' : '$25.00'}</span>
                </div>
                <div className="flex justify-between text-[#6E6D6D]">
                  <span>Tax</span>
                  <span>${(cartTotal * 0.08).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="border-t border-[#C9C1B6] pt-4">
                  <div className="flex justify-between text-xl font-medium text-[#050303]">
                    <span>Total</span>
                    <span>
                      ${(cartTotal + (cartTotal >= 500 ? 0 : 25) + cartTotal * 0.08).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </div>

              {cartTotal < 500 && (
                <p className="text-sm text-[#93634A] bg-[#F0EFEE] px-4 py-3 rounded-lg mb-6">
                  Add ${(500 - cartTotal).toLocaleString('en-US', { minimumFractionDigits: 2 })} more for free shipping!
                </p>
              )}

              <Link
                to="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-[#93634A] text-white px-6 py-4 rounded-lg font-medium hover:bg-[#623620] transition-colors mb-4"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/shop"
                className="block text-center text-[#6E6D6D] hover:text-[#050303] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
