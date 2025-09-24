import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";

export default function Navbar() {
  const auth = useSelector((state) => state.auth);
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      {/* Left: Logo */}
      <Link to="/" className="text-xl font-bold">
        MyShop
      </Link>

      {/* Right: Links */}
      <div className="flex items-center gap-6">
        <Link to="/cart">
          Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </Link>

        {auth.token ? (
          // User is logged in
          <div className="flex items-center gap-4">
            <span>Hello, {auth.user?.username || "User"}</span>
            <button
              onClick={() => dispatch(logout())}
              className="bg-red-500 px-2 py-1 rounded"
            >
              Logout
            </button>
          </div>
        ) : (
          // User is not logged in
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 text-white"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-green-500 px-3 py-1 rounded hover:bg-green-600 text-white"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

