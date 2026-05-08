import { Link } from "react-router-dom";

import {
  FaStar,
  FaHeart,
  FaShoppingCart,
  FaEye,
} from "react-icons/fa";

function ProductCard({ product }) {
  return (
    <div className="group relative bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 transition duration-500">
      
      {/* GLOW EFFECT */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

      {/* DISCOUNT BADGE */}
      <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl">
        20% OFF
      </div>

      {/* WISHLIST */}
      <button className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-pink-500 transition duration-300">
        <FaHeart />
      </button>

      {/* IMAGE SECTION */}
      <div className="relative overflow-hidden bg-white p-6">
        
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-60 w-full object-contain group-hover:scale-110 transition duration-700"
        />

        {/* QUICK ACTIONS */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-10 group-hover:translate-y-0 transition duration-500">
          
          <button className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-pink-500 transition">
            <FaShoppingCart />
          </button>

          <Link to={`/product/${product.id}`}>
            <button className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-cyan-500 transition">
              <FaEye />
            </button>
          </Link>
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 p-5 text-white">
        
        {/* CATEGORY */}
        <span className="inline-block px-4 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-4">
          {product.category}
        </span>

        {/* TITLE */}
        <h2 className="font-bold text-2xl line-clamp-1 leading-snug">
          {product.title}
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-400 text-sm mt-3 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* RATING */}
        <div className="flex items-center justify-between mt-5">
          
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-sm" />
              ))}
            </div>

            <span className="text-sm text-gray-400">
              ({product.rating})
            </span>
          </div>

          <span className="text-green-400 text-sm font-semibold">
            In Stock
          </span>
        </div>

        {/* PRICE + BUTTON */}
        <div className="flex items-center justify-between mt-6">
          
          <div>
            <h3 className="text-3xl font-black text-cyan-400">
              ${product.price}
            </h3>

            <span className="text-gray-500 line-through text-sm">
              ${(product.price + 50).toFixed(0)}
            </span>
          </div>

          <Link to={`/product/${product.id}`}>
            <button className="px-5 py-3 rounded-2xl bg-gradient-to-r cursor-pointer from-pink-500 to-purple-600 text-white font-semibold shadow-xl hover:scale-105 transition duration-300">
              View Details
            </button>
          </Link>
        </div>
      </div>

      {/* BOTTOM GLOW LINE */}
      <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-pink-500 to-cyan-400 transition-all duration-500"></div>
    </div>
  );
}

export default ProductCard;