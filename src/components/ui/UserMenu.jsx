import { useState } from "react";

import {
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const UserMenu = () => {
  const navigate = useNavigate();

  const { logout } = useAuth();

  const [open, setOpen] =
    useState(false);

  // Handle Logout
  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="
          flex
          items-center
          gap-3
          p-2
          rounded-xl
          hover:bg-gray-100
          transition-all
        "
      >
        {/* Avatar */}
        <img
          src="https://i.pravatar.cc/100"
          alt="avatar"
          className="
            w-10
            h-10
            rounded-full
            object-cover
          "
        />

        {/* User Info */}
        <div className="hidden sm:block text-left">
          <h4
            className="
              text-sm
              font-semibold
              text-gray-800
            "
          >
            Madhan
          </h4>

          <p
            className="
              text-xs
              text-gray-500
            "
          >
            Developer
          </p>
        </div>

        {/* Arrow */}
        <ChevronDown
          size={18}
          className={`
            transition-transform
            duration-300
            ${
              open
                ? "rotate-180"
                : ""
            }
          `}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute
            right-0
            top-16
            w-56
            bg-white
            rounded-2xl
            shadow-xl
            border
            border-gray-200
            overflow-hidden
            z-50
          "
        >
          {/* Profile */}
          <button
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              hover:bg-gray-50
              transition-all
            "
          >
            <User size={18} />

            <span>Profile</span>
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              hover:bg-red-50
              text-red-500
              transition-all
            "
          >
            <LogOut size={18} />

            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;