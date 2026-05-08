import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import {
  FaShoppingCart,
  FaUserCircle,
  FaStore,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  FiHome,
  FiLogIn,
  FiUserPlus,
} from "react-icons/fi";

function Navbar() {
  const { state } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();

  const totalItems = state.cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: <FiHome />,
    },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-[#0f172a]/80 border-b border-white/10 shadow-2xl">
      
      {/* GLOW EFFECT */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 via-cyan-500/5 to-purple-500/5"></div>

      <div className="relative z-10 px-6 md:px-14 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center shadow-2xl group-hover:rotate-6 transition duration-300">
            <FaStore className="text-white text-2xl" />
          </div>

          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-pink-500 to-cyan-400">
              ShopVerse
            </h1>

            <p className="text-gray-400 text-xs tracking-widest uppercase">
              Premium Ecommerce
            </p>
          </div>
        </Link>

        {/* NAVIGATION */}
        <div className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl transition duration-300 font-medium ${
                location.pathname === link.path
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-xl"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">
          
          {/* CART */}
          <Link
            to="/cart"
            className="relative group"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 transition duration-300 shadow-xl">
              <FaShoppingCart className="text-xl" />
            </div>

            {/* BADGE */}
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[28px] h-7 px-2 rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold flex items-center justify-center shadow-xl animate-bounce">
                {totalItems}
              </span>
            )}
          </Link>

          {/* USER SECTION */}
          {user ? (
            <div className="flex items-center gap-4">
              
              {/* USER CARD */}
              <div className="hidden md:flex items-center gap-3 bg-white/10 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-2xl">
                
                <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                  <FaUserCircle className="text-white text-2xl" />
                </div>

                <div>
                  <p className="text-white text-sm font-semibold line-clamp-1 max-w-[160px]">
                    {user.email}
                  </p>

                  <span className="text-green-400 text-xs">
                    Online
                  </span>
                </div>
              </div>

              {/* LOGOUT */}
              <button
                onClick={logout}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold shadow-xl hover:scale-105 transition duration-300"
              >
                <FaSignOutAlt />
                <span className="hidden md:block">
                  Logout
                </span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              
              {/* LOGIN */}
              <Link to="/login">
                <button className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 cursor-pointer border border-white/10 backdrop-blur-xl text-white hover:bg-white/20 transition duration-300">
                  <FiLogIn />
                  <span className="hidden md:block">
                    Login
                  </span>
                </button>
              </Link>

              {/* SIGNUP */}
              <Link to="/signup">
                <button className="flex items-center gap-2 px-5 py-3 rounded-2xl cursor-pointer bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-xl hover:scale-105 transition duration-300">
                  <FiUserPlus />
                  <span className="hidden md:block">
                    Signup
                  </span>
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;