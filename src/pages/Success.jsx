import { Link } from "react-router-dom";

import {
  FaCheckCircle,
  FaShoppingBag,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";

import {
  FiTruck,
  FiShield,
} from "react-icons/fi";

function Success() {
  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center px-6 overflow-hidden relative">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-pink-500/20 rounded-full blur-[140px]"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/20 rounded-full blur-[140px]"></div>

      {/* SUCCESS CARD */}
      <div className="relative z-10 w-full max-w-3xl bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[40px] p-8 md:p-14 shadow-2xl text-center">
        
        {/* SUCCESS ICON */}
        <div className="relative flex justify-center mb-10">
          
          <div className="absolute w-36 h-36 bg-green-500 blur-[80px] opacity-30 rounded-full"></div>

          <div className="relative w-32 h-32 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center shadow-2xl border-8 border-white/10">
            <FaCheckCircle className="text-white text-6xl" />
          </div>
        </div>

        {/* TITLE */}
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
          Order Placed  Successfully!
      
        </h1>

        {/* MESSAGE */}
        <p className="text-gray-300 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          Thank you for shopping with us. Your premium order has been confirmed
          and will be delivered soon.
        </p>

        {/* ORDER STATUS */}
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          
          <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl hover:scale-105 transition duration-300">
            <FaShoppingBag className="text-pink-400 text-4xl mx-auto mb-4" />

            <h3 className="text-xl font-bold text-white">
              Order Confirmed
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Your order has been successfully placed.
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl hover:scale-105 transition duration-300">
            <FiTruck className="text-cyan-400 text-4xl mx-auto mb-4" />

            <h3 className="text-xl font-bold text-white">
              Fast Delivery
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Estimated delivery within 2-4 days.
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl hover:scale-105 transition duration-300">
            <FiShield className="text-green-400 text-4xl mx-auto mb-4" />

            <h3 className="text-xl font-bold text-white">
              Secure Payment
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Payment completed safely and securely.
            </p>
          </div>
        </div>

        {/* RATING */}
        <div className="flex items-center justify-center gap-2 mt-12">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className="text-yellow-400 text-2xl"
            />
          ))}
        </div>

        <p className="text-gray-400 mt-3">
          Trusted by thousands of happy customers
        </p>

        {/* BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-5 mt-12">
          
          <Link to="/">
            <button className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold text-lg shadow-2xl hover:scale-105 transition duration-300 text-white">
              Continue Shopping
              <FaArrowRight />
            </button>
          </Link>

          <button className="px-8 py-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-xl hover:bg-white/20 transition text-white font-semibold">
            Track Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Success;