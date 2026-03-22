import { useState } from 'react';
import { Link } from 'wouter';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter subscription
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
    setEmail('');
  };

  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="container py-16 border-b border-gray-800">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Stay Connected
          </h3>
          <p className="text-gray-300 mb-8">
            Subscribe to our newsletter for exclusive updates, new artworks, and special offers.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 bg-gray-900 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-white transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-black font-medium hover:bg-gray-200 transition-colors"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="text-green-400 text-sm mt-2">Thank you for subscribing!</p>
          )}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h4 className="text-xl font-bold mb-4">BERO ARTS</h4>
            <p className="text-gray-400 text-sm">
              From Cantagalo to the World. Urban art with identity and impact.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h5 className="font-semibold mb-4">Shop</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/shop">
                  <a className="hover:text-white transition-colors">All Products</a>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=prints">
                  <a className="hover:text-white transition-colors">Prints</a>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=frames">
                  <a className="hover:text-white transition-colors">Frames</a>
                </Link>
              </li>
              <li>
                <Link href="/collections">
                  <a className="hover:text-white transition-colors">Collections</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h5 className="font-semibold mb-4">About</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/about">
                  <a className="hover:text-white transition-colors">About the Artist</a>
                </Link>
              </li>
              <li>
                <Link href="/global-impact">
                  <a className="hover:text-white transition-colors">Global Impact</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="hover:text-white transition-colors">Contact</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h5 className="font-semibold mb-4">Follow</h5>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 hover:bg-white hover:text-black transition-colors rounded-full"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 hover:bg-white hover:text-black transition-colors rounded-full"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 hover:bg-white hover:text-black transition-colors rounded-full"
              >
                <Facebook size={18} />
              </a>
              <a
                href="mailto:contact@beroarts.com"
                className="p-2 bg-gray-900 hover:bg-white hover:text-black transition-colors rounded-full"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2026 BERO ARTS. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Shipping Info
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
