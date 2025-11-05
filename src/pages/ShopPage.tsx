import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase, Product, Category } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';
import { Filter } from 'lucide-react';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const selectedCategory = searchParams.get('category');
  const showFeatured = searchParams.get('featured') === 'true';

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [selectedCategory, showFeatured]);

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
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let query = supabase.from('products').select('*');

      if (selectedCategory) {
        const { data: categoryData } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', selectedCategory)
          .maybeSingle();

        if (categoryData) {
          query = query.eq('category_id', categoryData.id);
        }
      }

      if (showFeatured) {
        query = query.eq('is_featured', true);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = (categorySlug: string | null) => {
    if (categorySlug) {
      setSearchParams({ category: categorySlug });
    } else {
      setSearchParams({});
    }
    setFilterOpen(false);
  };

  return (
    <div className="min-h-screen pt-20 bg-[#F0EFEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-serif text-[#050303] mb-4">
            {selectedCategory
              ? `${categories.find(c => c.slug === selectedCategory)?.name || 'Shop'}`
              : showFeatured
              ? 'Featured Collection'
              : 'All Jewelry'}
          </h1>
          <p className="text-lg text-[#6E6D6D]">
            {products.length} {products.length === 1 ? 'piece' : 'pieces'} available
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="lg:hidden w-full flex items-center justify-between bg-white px-4 py-3 rounded-lg shadow-md mb-4"
            >
              <span className="font-medium text-[#050303]">Filters</span>
              <Filter className="w-5 h-5" />
            </button>

            <div
              className={`${
                filterOpen ? 'block' : 'hidden'
              } lg:block bg-white rounded-lg shadow-md p-6`}
            >
              <h3 className="text-lg font-serif text-[#050303] mb-4">Categories</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => handleCategoryFilter(null)}
                    className={`w-full text-left px-3 py-2 rounded transition-colors ${
                      !selectedCategory
                        ? 'bg-[#93634A] text-white'
                        : 'text-[#6E6D6D] hover:bg-[#F0EFEE]'
                    }`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => handleCategoryFilter(category.slug)}
                      className={`w-full text-left px-3 py-2 rounded transition-colors ${
                        selectedCategory === category.slug
                          ? 'bg-[#93634A] text-white'
                          : 'text-[#6E6D6D] hover:bg-[#F0EFEE]'
                      }`}
                    >
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#93634A]" />
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl text-[#6E6D6D]">No products found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
