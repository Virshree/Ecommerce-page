import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  FaCreditCard,
  FaLock,
  FaMapMarkerAlt,
  FaUser,
  FaCity,
  FaCheckCircle,
} from "react-icons/fa";

import {
  FiTruck,
  FiShoppingBag,
  FiArrowRight,
} from "react-icons/fi";

function Checkout() {
  const { state, dispatch } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
  });

  const total = state.cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = 0;
  const tax = 20;

  const finalTotal = total + shipping + tax;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (state.cart.length === 0) {
      toast.error("Your cart is empty 🛒");
      return;
    }

    const promise = new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    toast.promise(promise, {
      loading: "Placing your premium order...",
      success: "🎉 Order placed successfully!",
      error: "Something went wrong",
    });

    await promise;

    dispatch({ type: "CLEAR_CART" });

    navigate("/success");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 md:px-14 py-12 overflow-hidden">
      
      {/* GLOW EFFECTS */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative z-10">
        
        {/* PAGE HEADER */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-xl mb-6">
            <FiShoppingBag className="text-pink-400" />
            <span className="text-sm tracking-wider uppercase">
              Secure Premium Checkout
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black leading-tight">
            Complete Your  Order Checkout
          
          </h1>

          <p className="text-gray-400 mt-5 text-lg max-w-2xl">
            Fill your shipping details and securely place your order.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          
          {/* LEFT FORM */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white/10 border border-white/10 rounded-[35px] p-8 backdrop-blur-2xl shadow-2xl"
          >
            
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600">
                <FaCreditCard size={24} />
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  Shipping Details
                </h2>

                <p className="text-gray-400 mt-1">
                  Enter your delivery information
                </p>
              </div>
            </div>

            {/* INPUT GRID */}
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* NAME */}
              <div className="relative">
                <FaUser className="absolute left-5 top-1/2 -translate-y-1/2 text-pink-400" />

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-14 pr-5 py-4 rounded-2xl bg-[#1e293b] border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              {/* CITY */}
              <div className="relative">
                <FaCity className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-400" />

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={form.city}
                  onChange={handleChange}
                  required
                  className="w-full pl-14 pr-5 py-4 rounded-2xl bg-[#1e293b] border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            {/* ADDRESS */}
            <div className="relative mt-6">
              <FaMapMarkerAlt className="absolute left-5 top-6 text-pink-400" />

              <textarea
                name="address"
                placeholder="Full Address"
                value={form.address}
                onChange={handleChange}
                required
                rows="4"
                className="w-full pl-14 pr-5 py-4 rounded-2xl bg-[#1e293b] border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
              ></textarea>
            </div>

            {/* PINCODE */}
            <div className="relative mt-6">
              <FaCheckCircle className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-400" />

              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={handleChange}
                required
                className="w-full pl-14 pr-5 py-4 rounded-2xl bg-[#1e293b] border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            {/* PAYMENT BOX */}
            <div className="mt-8 bg-[#1e293b] border border-white/10 rounded-3xl p-6">
              
              <div className="flex items-center gap-4">
                <FaLock className="text-green-400 text-2xl" />

                <div>
                  <h3 className="font-bold text-lg">
                    Secure Payment
                  </h3>

                  <p className="text-gray-400 text-sm">
                    Your payment information is encrypted and secure.
                  </p>
                </div>
              </div>
            </div>

            {/* BUTTON */}
            <button className="w-full mt-10 flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold text-lg shadow-2xl hover:scale-105 transition duration-300">
              Place Order
              <FiArrowRight />
            </button>
          </form>

          {/* RIGHT SUMMARY */}
          <div className="h-fit sticky top-10">
            
            <div className="bg-white/10 border border-white/10 rounded-[35px] p-8 backdrop-blur-2xl shadow-2xl">
              
              <h2 className="text-3xl font-black mb-8">
                Order Summary
              </h2>

              {/* PRODUCTS */}
              <div className="space-y-5 max-h-[350px] overflow-y-auto pr-2">
                {state.cart.length === 0 ? (
                  <p className="text-gray-400">
                    Your cart is empty
                  </p>
                ) : (
                  state.cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 bg-[#1e293b] border border-white/10 rounded-2xl p-4"
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-20 h-20 rounded-xl object-cover bg-white"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold line-clamp-1">
                          {item.title}
                        </h3>

                        <p className="text-gray-400 text-sm mt-1">
                          Qty: {item.quantity}
                        </p>

                        <h4 className="text-cyan-400 font-bold mt-2">
                          $
                          {(item.price * item.quantity).toFixed(2)}
                        </h4>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* PRICE DETAILS */}
              <div className="border-t border-white/10 mt-8 pt-6 space-y-4">
                
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>

                  <span className="text-green-400">
                    Free
                  </span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                  <h2 className="text-2xl font-bold">
                    Total
                  </h2>

                  <h2 className="text-4xl font-black text-cyan-400">
                    ${finalTotal.toFixed(2)}
                  </h2>
                </div>
              </div>

              {/* FEATURES */}
              <div className="mt-8 space-y-4">
                
                <div className="flex items-center gap-4 text-gray-300">
                  <FiTruck className="text-cyan-400 text-xl" />
                  <span>Fast & Free Delivery</span>
                </div>

                <div className="flex items-center gap-4 text-gray-300">
                  <FaLock className="text-green-400 text-xl" />
                  <span>100% Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;