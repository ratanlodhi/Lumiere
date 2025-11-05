import { Gem, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#050303] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Gem className="w-8 h-8 text-[#B3925F]" />
              <span className="text-2xl font-serif tracking-wide">Lumière</span>
            </div>
            <p className="text-[#C9C1B6] leading-relaxed">
              Crafting timeless elegance through exceptional jewelry that celebrates life's precious moments.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-serif mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif mb-4">Customer Care</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  Shipping Information
                </a>
              </li>
              <li>
                <a href="#" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  Care Instructions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#B3925F] flex-shrink-0 mt-0.5" />
                <span className="text-[#C9C1B6]">
                  123 Jewelry Lane<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#B3925F] flex-shrink-0" />
                <a href="tel:+1234567890" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#B3925F] flex-shrink-0" />
                <a href="mailto:info@lumiere.com" className="text-[#C9C1B6] hover:text-[#B3925F] transition-colors">
                  info@lumiere.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#6E6D6D]/30 mt-12 pt-8 text-center">
          <p className="text-[#C9C1B6]">
            © {new Date().getFullYear()} Lumière Jewelry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
