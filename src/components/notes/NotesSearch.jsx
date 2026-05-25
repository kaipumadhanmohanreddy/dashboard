import {
  Search,
} from "lucide-react";

const NotesSearch = ({
  search,
  setSearch,
}) => {
  return (
    <div
      className="
        flex
        items-center
        gap-3

        px-4
        py-3

        rounded-2xl

        bg-white
        dark:bg-gray-900

        border
        border-gray-200
        dark:border-gray-800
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
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        placeholder="Search notes..."
        className="
          flex-1
          bg-transparent
          outline-none

          text-gray-800
          dark:text-white
        "
      />
    </div>
  );
};

export default NotesSearch;