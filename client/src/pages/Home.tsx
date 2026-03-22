import { Link } from 'wouter';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import { motion } from 'framer-motion';

export default function Home() {
  const featuredProducts = [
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
    {
      id: 4,
      slug: 'street-poetry',
      name: 'Street Poetry',
      price: '140.00',
      image: 'https://via.placeholder.com/400x400?text=Street+Poetry',
      isLimitedEdition: false,
    },
    {
      id: 5,
      slug: 'favela-rising',
      name: 'Favela Rising',
      price: '200.00',
      image: 'https://via.placeholder.com/400x400?text=Favela+Rising',
      isLimitedEdition: true,
    },
    {
      id: 6,
      slug: 'colors-of-life',
      name: 'Colors of Life',
      price: '160.00',
      image: 'https://via.placeholder.com/400x400?text=Colors+of+Life',
      isLimitedEdition: false,
    },
  ];

  return (
    <Layout>
      {/* Hero Banner with Background Image */}
      <section className="relative h-screen md:h-[600px] lg:h-[700px] overflow-hidden flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310419663029999541/RXRRrviZB7rnqmLbPsfFUZ/QUERIDÃONACOMUNIDADE.00_04_17_23.Quadro006_ee9e0a8a.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              From Cantagalo<br />
              to the World
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed max-w-2xl">
              Urban art with identity and impact. Discover authentic artworks that transcend borders and celebrate the vibrant culture of Rio de Janeiro.
            </p>
            <Link href="/shop">
              <a className="inline-block px-8 py-4 bg-white text-black font-bold text-lg hover:bg-gray-200 transition-colors">
                Explore the Collection
              </a>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-24 md:py-32 lg:py-40 bg-white">
        <div className="container">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Featured Artworks</h2>
          <p className="text-lg text-gray-600 mb-16 max-w-2xl">
            Explore our curated selection of the most impactful pieces from BERO's collection.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={() => console.log('Add to cart:', product.id)}
                onAddToWishlist={() => console.log('Add to wishlist:', product.id)}
              />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/shop">
              <a className="inline-block px-8 py-3 border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-colors">
                View All Products
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 lg:py-40 bg-black text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Own a Piece of Art?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Explore our complete collection and discover the perfect artwork for your space.
          </p>
          <Link href="/shop">
            <a className="inline-block px-8 py-4 bg-white text-black font-bold text-lg hover:bg-gray-200 transition-colors">
              Start Shopping
            </a>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
