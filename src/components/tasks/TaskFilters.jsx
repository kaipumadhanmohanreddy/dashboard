import {
  Search,
} from "lucide-react";

const TaskFilters = ({
  search,
  setSearch,
  filter,
  setFilter,
}) => {
  return (
    <div
      className="
        flex
        flex-col
        lg:flex-row
        gap-4
      "
    >
      {/* Search */}
      <div
        className="
          flex
          items-center
          gap-3

          flex-1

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
          placeholder="Search tasks..."
          className="
            flex-1
            bg-transparent
            outline-none

            text-gray-800
            dark:text-white
          "
        />
      </div>

      {/* Filter */}
      <select
        value={filter}
        onChange={(e) =>
          setFilter(
            e.target.value
          )
        }
        className="
          px-4
          py-3

          rounded-2xl

          bg-white
          dark:bg-gray-900

          border
          border-gray-200
          dark:border-gray-800

          text-gray-800
          dark:text-white

          outline-none
        "
      >
        <option value="All">
          All Tasks
        </option>

        <option value="Completed">
          Completed
        </option>

        <option value="Pending">
          Pending
        </option>

        <option value="In Progress">
          In Progress
        </option>
      </select>
    </div>
  );
};

export default TaskFilters;