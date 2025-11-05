import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Category } from '../lib/supabase';

export function CategoryGrid() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#93634A]" />
      </div>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F0EFEE]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#050303] mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-[#6E6D6D] max-w-2xl mx-auto">
            Explore our carefully curated collections of fine jewelry
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 aspect-square"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                style={{ backgroundImage: `url(${category.image_url})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#050303]/80 via-[#050303]/40 to-transparent group-hover:from-[#050303]/90 transition-all duration-500" />
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-serif text-white mb-2 transform group-hover:translate-y-[-4px] transition-transform duration-300">
                  {category.name}
                </h3>
                <p className="text-[#F0EFEE] text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {category.description}
                </p>
                <div className="mt-3 text-[#B3925F] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore Collection →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
