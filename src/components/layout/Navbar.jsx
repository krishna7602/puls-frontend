import { Link, useNavigate } from "react-router-dom";
import { LogOut, Video, User } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import React from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">

          {/* Logo */}
          <Link
            to="/dashboard"
            className="flex items-center gap-3 group"
          >
            <div className="bg-blue-100 p-2 rounded-xl group-hover:scale-105 transition">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-lg sm:text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition">
              Video Platform
            </span>
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* User Info */}
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 transition cursor-default">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>

              <div className="hidden sm:block leading-tight">
                <p className="text-sm font-medium text-gray-800">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {user?.role || "viewer"}
                </p>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium
                text-red-600 rounded-xl
                hover:bg-red-50 active:scale-95
                transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
