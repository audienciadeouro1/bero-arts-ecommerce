import { useState } from "react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Shop() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const categories = [
    { id: "all", key: "all_products" },
    { id: "frames", key: "frames" },
    { id: "prints", key: "prints" },
    { id: "limited", key: "limited_edition" },
  ];

  const products = [
    {
      id: 1,
      slug: "brasileirinhos-ipanema",
      name: t("landing.gallery.artworks.ipanema_sunset.title"),
      price: "1200.00",
      image: "/images/bero/art-ipanema.jpg",
      isLimitedEdition: true,
      category: "frames",
    },
    {
      id: 2,
      slug: "berco-do-samba",
      name: t("landing.gallery.artworks.berco_samba.title"),
      price: "1350.00",
      image: "/images/bero/art-berco-samba.jpg",
      isLimitedEdition: true,
      category: "frames",
    },
    {
      id: 3,
      slug: "comissao-de-frente",
      name: t("landing.gallery.artworks.comissao_frente.title"),
      price: "1400.00",
      image: "/images/bero/art-comissao-frente.jpg",
      isLimitedEdition: true,
      category: "limited",
    },
    {
      id: 4,
      slug: "inimigos-do-fim",
      name: t("landing.gallery.artworks.inimigos_fim.title"),
      price: "1250.00",
      image: "/images/bero/art-inimigos-fim.jpg",
      isLimitedEdition: true,
      category: "frames",
    },
    {
      id: 5,
      slug: "casinhas-do-cantagalo",
      name: t("landing.gallery.artworks.casinhas_cantagalo.title"),
      price: "1100.00",
      image: "/images/bero/art-casinhas.jpg",
      isLimitedEdition: false,
      category: "prints",
    },
    {
      id: 6,
      slug: "roda-de-samba-no-morro",
      name: t("landing.gallery.artworks.roda_morro.title"),
      price: "1500.00",
      image: "/images/bero/art-roda-morro.jpg",
      isLimitedEdition: true,
      category: "limited",
    },
  ];

  const filtered = products
    .filter((p) => (!selectedCategory || p.category === selectedCategory))
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-low") return Number(a.price) - Number(b.price);
      if (sortBy === "price-high") return Number(b.price) - Number(a.price);
      return 0;
    });

  return (
    <Layout>
      <div className="linen-texture min-h-screen py-14 text-[#161412]">
        <div className="container">
          <div className="mb-12">
            <h1 className="font-editorial text-5xl font-semibold md:text-6xl">
              {t("shop.title")}
            </h1>
            <p className="mt-3 text-lg text-[#5A534A]">{t("shop.description")}</p>
          </div>

          <div className="mb-12">
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A534A]"
                size={20}
              />
              <input
                type="text"
                placeholder={t("shop.search_placeholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-[#161412]/20 bg-white py-3 pl-12 pr-4 focus:border-[#D94B2B] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-8">
            <aside className="hidden w-52 flex-shrink-0 lg:block">
              <div className="sticky top-28">
                <h3 className="font-art mb-6 text-sm font-bold tracking-wider uppercase">
                  {t("shop.categories_title")}
                </h3>
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id === "all" ? null : cat.id)}
                      className={`block text-left text-sm transition-colors ${
                        selectedCategory === cat.id || (cat.id === "all" && !selectedCategory)
                          ? "font-semibold text-[#D94B2B]"
                          : "text-[#5A534A] hover:text-[#161412]"
                      }`}
                    >
                      {t(`shop.category.${cat.key}`)}
                    </button>
                  ))}
                </div>

                <div className="mt-12">
                  <h3 className="font-art mb-4 text-sm font-bold tracking-wider uppercase">
                    {t("shop.sort_by_title")}
                  </h3>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full border border-[#161412]/20 bg-white px-3 py-2 text-sm focus:border-[#D94B2B] focus:outline-none"
                  >
                    <option value="newest">{t("shop.sort_by.newest")}</option>
                    <option value="price-low">{t("shop.sort_by.price_low")}</option>
                    <option value="price-high">{t("shop.sort_by.price_high")}</option>
                    <option value="popular">{t("shop.sort_by.popular")}</option>
                  </select>
                </div>
              </div>
            </aside>

            <main className="flex-1">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onAddToCart={() => console.log("Add to cart:", product.id)}
                    onAddToWishlist={() => console.log("Add to wishlist:", product.id)}
                  />
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="py-16 text-center">
                  <p className="text-lg text-[#5A534A]">{t("shop.no_products_found")}</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </Layout>
  );
}
