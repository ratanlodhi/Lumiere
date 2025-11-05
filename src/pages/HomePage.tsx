import { HeroBanner } from '../components/HeroBanner';
import { CategoryGrid } from '../components/CategoryGrid';
import { FeaturedProducts } from '../components/FeaturedProducts';

export function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroBanner />
      <CategoryGrid />
      <FeaturedProducts />
    </div>
  );
}
