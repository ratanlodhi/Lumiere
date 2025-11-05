import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Gem } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-[#C9C1B6]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <Gem className="w-8 h-8 text-[#93634A] group-hover:text-[#B3925F] transition-colors" />
            <span className="text-2xl font-serif text-[#050303] tracking-wide">Lumière</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-[#6E6D6D] hover:text-[#050303] transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#93634A] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-[#6E6D6D] hover:text-[#050303] transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#C9C1B6]/30">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/about"
                className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-[#6E6D6D] hover:text-[#050303] transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
