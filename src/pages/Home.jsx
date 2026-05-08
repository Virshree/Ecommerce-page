import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";

import {
  FiSearch,
  FiTrendingUp,
  FiShoppingCart,
} from "react-icons/fi";

import {
  FaStar,
  FaShippingFast,
  FaHeadset,
} from "react-icons/fa";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((res) => {
      setProducts(res.data.products);
      setLoading(false);
    });
  }, []);

  // Categories
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Filter
  const filteredProducts = products
    .filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      category === "all" ? true : item.category === category
    );

  // Sort
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return 0;
  });

  // Skeleton Loader
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative px-6 md:px-14 py-20">
        
        {/* Background Blur */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-pink-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-6 backdrop-blur-lg">
              <FiTrendingUp />
              <span className="text-sm">
                Trending Ecommerce Collection 2026
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Discover  Premium Shopping
             
              Experience
            </h1>

            <p className="text-gray-300 mt-6 text-lg max-w-xl leading-relaxed">
              Explore stylish collections, trending gadgets, premium fashion,
              and top-quality products with lightning-fast delivery.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <button className="px-7 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-semibold shadow-2xl hover:scale-105 transition duration-300">
                Shop Collection
              </button>

              <button className="px-7 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 transition">
                Explore Deals
              </button>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              <div className="bg-white/10 border border-white/10 rounded-2xl p-4 backdrop-blur-lg">
                <h2 className="text-3xl font-bold">10K+</h2>
                <p className="text-gray-300 text-sm">Products</p>
              </div>

              <div className="bg-white/10 border border-white/10 rounded-2xl p-4 backdrop-blur-lg">
                <h2 className="text-3xl font-bold">24/7</h2>
                <p className="text-gray-300 text-sm">Support</p>
              </div>

              <div className="bg-white/10 border border-white/10 rounded-2xl p-4 backdrop-blur-lg">
                <h2 className="text-3xl font-bold">4.9★</h2>
                <p className="text-gray-300 text-sm">Ratings</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            
            <div className="absolute w-[450px] h-[450px] bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full blur-[120px] opacity-30"></div>

            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
              alt="shopping"
              className="relative z-10 w-full max-w-lg rounded-[40px] shadow-2xl border border-white/10 object-cover"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 md:px-14 mb-14">
        <div className="grid md:grid-cols-3 gap-6">
          
          <div className="bg-white/10 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">
            <FaShippingFast className="text-4xl text-cyan-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-300">
              Get your orders delivered quickly with secure packaging.
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">
            <FaStar className="text-4xl text-yellow-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Top Quality</h3>
            <p className="text-gray-300">
              Premium products with trusted customer satisfaction.
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">
            <FaHeadset className="text-4xl text-pink-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">24/7 Support</h3>
            <p className="text-gray-300">
              Dedicated support team always available for your help.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER SECTION */}
      <section className="px-6 md:px-14 mb-10">
        <div className="bg-white/10 border border-white/10 rounded-[30px] p-6 backdrop-blur-2xl shadow-2xl">
          
          <div className="flex flex-col lg:flex-row gap-4">
            
            {/* SEARCH */}
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                size={22}
              />

              <input
                type="text"
                placeholder="Search premium products..."
                className="w-full pl-14 pr-5 py-4 rounded-2xl bg-[#1e293b] border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* CATEGORY */}
            <select
              className="px-5 py-4 rounded-2xl bg-[#1e293b] border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat, i) => (
                <option key={i} value={cat}>
                  {cat.toUpperCase()}
                </option>
              ))}
            </select>

            {/* SORT */}
            <select
              className="px-5 py-4 rounded-2xl bg-[#1e293b] border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Sort By</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* PRODUCT HEADER */}
      <section className="px-6 md:px-14 flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-black">
            Trending Products
          </h2>

          <p className="text-gray-400 mt-2">
            Explore our latest premium collection
          </p>
        </div>

        <div className="hidden md:flex items-center gap-3 bg-white/10 border border-white/10 px-5 py-3 rounded-2xl backdrop-blur-xl">
          <FiShoppingCart size={22} />
          <span className="font-semibold">
            {sortedProducts.length} Products
          </span>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-6 md:px-14 pb-20">
        {sortedProducts.length === 0 ? (
          <div className="text-center py-24">
            <img
              src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png"
              alt="empty"
              className="w-44 mx-auto mb-6 opacity-70"
            />

            <h2 className="text-4xl font-bold mb-3">
              No Products Found
            </h2>

            <p className="text-gray-400">
              Try another category or search keyword
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sortedProducts.map((item) => (
              <div
                key={item.id}
                className="hover:-translate-y-3 transition duration-500"
              >
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;