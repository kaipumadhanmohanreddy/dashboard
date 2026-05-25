import {
  Moon,
  Sun,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } =
    useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        w-11
        h-11
        rounded-xl
        flex
        items-center
        justify-center
        border
        border-gray-200
        dark:border-gray-700
        bg-white
        dark:bg-gray-800
        text-gray-700
        dark:text-gray-200
        transition-all
      "
    >
      {theme === "light" ? (
        <Moon size={20} />
      ) : (
        <Sun size={20} />
      )}
    </button>
  );
};

export default ThemeToggle;