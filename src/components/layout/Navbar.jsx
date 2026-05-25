import { Bell, Menu, Search } from "lucide-react";

import ThemeToggle from "../ui/ThemeToggle";

import { useDashboard } from "../../context/DashboardContext";

const Navbar = () => {
  const { setSidebarOpen } = useDashboard();

  return (
    <header
  className="
    sticky
    top-0
    z-40

    h-20

    flex
    items-center
    justify-between

    px-4
    md:px-6

    border-b
    border-gray-800

    bg-[#020817]/90

    backdrop-blur-md
  "
>
      <div
        className="
          h-full

          flex
          items-center
          justify-between

          px-4
          md:px-8
        "
      >
        {/* Left */}
        <div
          className="
            flex
            items-center
            gap-4
          "
        >
          {/* Mobile Menu */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="
              lg:hidden

              text-gray-700
              dark:text-gray-300
            "
          >
            <Menu size={24} />
          </button>

          {/* Search */}
          <div
            className="
              hidden
              md:flex

              items-center
              gap-3

              w-[350px]

              px-4
              py-3

              rounded-2xl

              bg-gray-100
              dark:bg-gray-800
            "
          >
            <Search
              size={18}
              className="
                text-gray-500
              "
            />

            <input
              type="text"
              placeholder="Search..."
              className="
                flex-1
                bg-transparent
                outline-none

                text-sm

                text-gray-800
                dark:text-white
              "
            />
          </div>
        </div>

        {/* Right */}
        <div
          className="
            flex
            items-center
            gap-4
          "
        >
          {/* Theme */}
          <ThemeToggle />

          {/* Notifications */}
          <button
            className="
              relative

              w-11
              h-11

              rounded-2xl

              bg-gray-100
              dark:bg-gray-800

              flex
              items-center
              justify-center
            "
          >
            <Bell
              size={20}
              className="
                text-gray-700
                dark:text-gray-300
              "
            />

            <span
              className="
                absolute
                top-2
                right-2

                w-2
                h-2

                rounded-full
                bg-red-500
              "
            />
          </button>

          {/* Avatar */}
          <button
            className="
              flex
              items-center
              gap-3

              px-3
              py-2

              rounded-2xl

              bg-gray-100
              dark:bg-gray-800
            "
          >
            <div
              className="
                w-10
                h-10

                rounded-full

                bg-blue-600

                flex
                items-center
                justify-center

                text-white
                font-semibold
              "
            >
              M
            </div>

            <div className="hidden md:block">
              <p
                className="
                  text-sm
                  font-medium

                  text-gray-800
                  dark:text-white
                "
              >
                Madhan
              </p>

              <p
                className="
                  text-xs

                  text-gray-500
                "
              >
                Developer
              </p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
