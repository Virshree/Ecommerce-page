import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

import {
  FaTrash,
  FaShoppingCart,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

import { FiPlus, FiMinus, FiTruck } from "react-icons/fi";

function Cart() {
  const { state, dispatch } = useCart();

  const total = state.cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 md:px-14 py-12 overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative z-10">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-12">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 shadow-2xl">
            <FaShoppingCart size={28} />
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-black">
              Shopping Cart
            </h1>

            <p className="text-gray-400 mt-2">
              Manage your premium collection
            </p>
          </div>
        </div>

        {/* EMPTY CART */}
        {state.cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            
            <div className="w-40 h-40 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-xl border border-white/10 mb-8">
              <FaShoppingCart size={70} className="text-pink-400" />
            </div>

            <h2 className="text-4xl font-black mb-4">
              Your Cart is Empty
            </h2>

            <p className="text-gray-400 max-w-md text-lg">
              Looks like you haven't added anything yet. Explore products and
              start shopping now.
            </p>

            <Link to="/">
              <button className="mt-8 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold text-lg hover:scale-105 transition duration-300 shadow-2xl">
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* LEFT CART ITEMS */}
            <div className="lg:col-span-2 space-y-6">
              
              {state.cart.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white/10 border border-white/10 rounded-[30px] p-6 backdrop-blur-2xl shadow-2xl hover:border-pink-500/30 transition duration-500"
                >
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    
                    {/* IMAGE */}
                    <div className="relative overflow-hidden rounded-3xl bg-white p-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-40 h-40 object-contain group-hover:scale-110 transition duration-500"
                      />
                    </div>

                    {/* DETAILS */}
                    <div className="flex-1 w-full">
                      
                      <div className="flex justify-between gap-5 flex-wrap">
                        <div>
                          <span className="inline-block px-4 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-4">
                            {item.category}
                          </span>

                          <h2 className="text-2xl font-bold leading-snug">
                            {item.title}
                          </h2>

                          <p className="text-gray-400 mt-3 line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        {/* PRICE */}
                        <h2 className="text-3xl font-black text-cyan-400">
                          ${item.price}
                        </h2>
                      </div>

                      {/* ACTIONS */}
                      <div className="flex flex-wrap items-center justify-between mt-8 gap-5">
                        
                        {/* QUANTITY */}
                        <div className="flex items-center gap-4 bg-[#1e293b] px-4 py-3 rounded-2xl border border-white/10">
                          
                          <button
                            onClick={() =>
                              dispatch({
                                type: "DECREASE_QTY",
                                payload: item.id,
                              })
                            }
                            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-pink-500 transition flex items-center justify-center"
                          >
                            <FiMinus />
                          </button>

                          <span className="text-xl font-bold min-w-[30px] text-center">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              dispatch({
                                type: "INCREASE_QTY",
                                payload: item.id,
                              })
                            }
                            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-cyan-500 transition flex items-center justify-center"
                          >
                            <FiPlus />
                          </button>
                        </div>

                        {/* REMOVE */}
                        <button
                          onClick={() =>
                            dispatch({
                              type: "REMOVE_FROM_CART",
                              payload: item.id,
                            })
                          }
                          className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition duration-300"
                        >
                          <FaTrash />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT SUMMARY */}
            <div className="h-fit sticky top-10">
              
              <div className="bg-white/10 border border-white/10 rounded-[35px] p-8 backdrop-blur-2xl shadow-2xl">
                
                <h2 className="text-3xl font-black mb-8">
                  Order Summary
                </h2>

                {/* PRICE DETAILS */}
                <div className="space-y-5 border-b border-white/10 pb-6">
                  
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span className="text-green-400">Free</span>
                  </div>

                  <div className="flex justify-between text-gray-300">
                    <span>Tax</span>
                    <span>$20.00</span>
                  </div>
                </div>

                {/* TOTAL */}
                <div className="flex justify-between items-center mt-6">
                  <h2 className="text-2xl font-bold">Total</h2>

                  <h2 className="text-4xl font-black text-cyan-400">
                    ${(total + 20).toFixed(2)}
                  </h2>
                </div>

                {/* FEATURES */}
                <div className="space-y-4 mt-8">
                  
                  <div className="flex items-center gap-4 text-gray-300">
                    <FiTruck className="text-cyan-400 text-xl" />
                    <span>Free Fast Delivery</span>
                  </div>

                  <div className="flex items-center gap-4 text-gray-300">
                    <FaShieldAlt className="text-green-400 text-xl" />
                    <span>Secure Payment</span>
                  </div>
                </div>

                {/* CHECKOUT BUTTON */}
                <Link to="/checkout">
                  <button className="w-full mt-10 flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold text-lg shadow-2xl hover:scale-105 transition duration-300">
                    Proceed to Checkout
                    <FaArrowRight />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;