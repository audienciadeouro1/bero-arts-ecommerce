import { useState } from 'react';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import { Search } from 'lucide-react';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'prints', name: 'Prints' },
    { id: 'frames', name: 'Frames' },
    { id: 'tshirts', name: 'T-Shirts' },
    { id: 'mugs', name: 'Mugs' },
    { id: 'floors', name: 'Floor Art' },
    { id: 'limited', name: 'Limited Edition' },
  ];

  // TODO: Fetch products from API
  const products = [
    {
      id: 1,
      slug: 'cantagalo-dreams',
      name: 'Cantagalo Dreams',
      price: '150.00',
      image: 'https://via.placeholder.com/400x400?text=Cantagalo+Dreams',
      isLimitedEdition: true,
    },
    {
      id: 2,
      slug: 'urban-soul',
      name: 'Urban Soul',
      price: '120.00',
      image: 'https://via.placeholder.com/400x400?text=Urban+Soul',
      isLimitedEdition: false,
    },
    {
      id: 3,
      slug: 'global-vibes',
      name: 'Global Vibes',
      price: '180.00',
      image: 'https://via.placeholder.com/400x400?text=Global+Vibes',
      isLimitedEdition: true,
    },
  ];

  return (
    <Layout>
      <div className="container py-12">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Shop</h1>
          <p className="text-lg text-gray-600">
            Discover our collection of unique artworks and merchandise.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors"
            />
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Categories */}
          <aside className="w-48 flex-shrink-0 hidden lg:block">
            <div className="sticky top-24">
              <h3 className="font-bold text-lg mb-6">Categories</h3>
              <div className="space-y-3">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id === 'all' ? null : cat.id)}
                    className={`block text-left text-sm transition-colors ${
                      (selectedCategory === cat.id || (cat.id === 'all' && !selectedCategory))
                        ? 'font-semibold text-black'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Sort */}
              <div className="mt-12">
                <h3 className="font-bold text-lg mb-6">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-black transition-colors text-sm"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Main Content - Products */}
          <main className="flex-1">
            {/* Mobile Category Filter */}
            <div className="lg:hidden mb-8">
              <select
                value={selectedCategory || 'all'}
                onChange={(e) => setSelectedCategory(e.target.value === 'all' ? null : e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black transition-colors"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={() => console.log('Add to cart:', product.id)}
                  onAddToWishlist={() => console.log('Add to wishlist:', product.id)}
                />
              ))}
            </div>

            {/* No Results */}
            {products.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">No products found.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </Layout>
  );
}
