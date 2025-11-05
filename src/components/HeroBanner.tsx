import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function HeroBanner() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1468379/pexels-photo-1468379.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050303]/70 to-[#050303]/30" />
      </div>

      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight animate-fade-in">
              Sparkle Every Moment
            </h1>
            <p className="text-xl md:text-2xl text-[#F0EFEE] mb-8 leading-relaxed animate-fade-in-delay">
              Discover timeless elegance with our curated collection of exquisite jewelry, crafted to perfection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delay-2">
              <Link
                to="/shop"
                className="group inline-flex items-center justify-center px-8 py-4 bg-[#B3925F] text-white font-medium rounded-sm hover:bg-[#93634A] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Shop New Arrivals
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/shop?featured=true"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-sm hover:bg-white/20 transition-all duration-300 border border-white/30"
              >
                View Collection
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </div>
  );
}
