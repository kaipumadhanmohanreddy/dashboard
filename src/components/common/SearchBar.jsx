import { Search } from "lucide-react";

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search...",
}) => {
  return (
    <div
      className="
        flex
        items-center
        gap-2
        bg-white
        border
        border-gray-200
        rounded-xl
        px-4
        py-3
      "
    >
      <Search
        size={18}
        className="text-gray-400"
      />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          outline-none
          text-sm
          bg-transparent
        "
      />
    </div>
  );
};

export default SearchBar;