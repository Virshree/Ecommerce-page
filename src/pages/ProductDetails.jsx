import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

import {
  FaStar,
  FaShoppingCart,
  FaBolt,
  FaHeart,
  FaShieldAlt,
} from "react-icons/fa";

import { FiTruck } from "react-icons/fi";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const { dispatch } = useCart();

  useEffect(() => {
    getProductById(id).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product)
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-pink-500 border-solid"></div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 md:px-14 py-12 overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-14 items-center">
        
        {/* LEFT IMAGE SECTION */}
        <div className="relative group">
          
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-[40px] blur-3xl opacity-20 group-hover:opacity-40 transition duration-500"></div>

          {/* Image Card */}
          <div className="relative bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 shadow-2xl overflow-hidden">
            
            {/* Wishlist */}
            <button className="absolute top-6 right-6 bg-white/10 hover:bg-pink-500 transition p-3 rounded-full backdrop-blur-xl">
              <FaHeart />
            </button>

            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-[450px] object-contain group-hover:scale-110 transition duration-700"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          
          {/* CATEGORY */}
          <span className="inline-block px-5 py-2 rounded-full bg-pink-500/20 text-pink-400 text-sm font-semibold border border-pink-500/20 mb-5 uppercase tracking-wider">
            {product.category}
          </span>

          {/* TITLE */}
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            {product.title}
          </h1>

          {/* RATING */}
          <div className="flex items-center gap-3 mt-5">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <span className="text-gray-300 text-lg">
              ({product.rating} Ratings)
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-300 text-lg leading-relaxed mt-8">
            {product.description}
          </p>

          {/* PRICE SECTION */}
          <div className="flex items-center gap-5 mt-8 flex-wrap">
            
            <h2 className="text-5xl font-black text-cyan-400">
              ${product.price}
            </h2>

            <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">
              20% OFF
            </span>

            <span className="line-through text-gray-500 text-2xl">
              ${(product.price + 50).toFixed(0)}
            </span>
          </div>

          {/* STOCK */}
          <div className="mt-6 flex items-center gap-3">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>

            <span className="text-green-400 font-semibold">
              In Stock - Ready to Ship
            </span>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-10">
            
            {/* ADD TO CART */}
            <button
              onClick={() => {
                dispatch({ type: "ADD_TO_CART", payload: product });
                toast.success("Added to cart 🛒");
              }}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold text-lg shadow-2xl hover:scale-105 transition duration-300"
            >
              <FaShoppingCart />
              Add To Cart
            </button>

         
          </div>

          {/* FEATURES */}
          <div className="grid sm:grid-cols-3 gap-5 mt-14">
            
            <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
              <FiTruck className="text-3xl text-cyan-400 mb-3" />
              <h3 className="font-bold text-lg">Free Delivery</h3>
              <p className="text-gray-400 text-sm mt-1">
                Fast & secure shipping
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
              <FaShieldAlt className="text-3xl text-green-400 mb-3" />
              <h3 className="font-bold text-lg">Secure Payment</h3>
              <p className="text-gray-400 text-sm mt-1">
                100% protected checkout
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
              <FaStar className="text-3xl text-yellow-400 mb-3" />
              <h3 className="font-bold text-lg">Premium Quality</h3>
              <p className="text-gray-400 text-sm mt-1">
                Trusted by thousands
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;