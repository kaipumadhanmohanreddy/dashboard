const CalendarDay = ({
  day,
  tasks,
}) => {
  return (
    <div
      className="
        min-h-[120px]

        rounded-2xl

        border
        border-gray-200
        dark:border-gray-800

        bg-white
        dark:bg-gray-900

        p-3

        transition-all
        hover:shadow-lg
      "
    >
      {/* Day */}
      <div
        className="
          flex
          justify-between
          items-center
        "
      >
        <span
          className="
            text-sm
            font-semibold

            text-gray-900
            dark:text-white
          "
        >
          {day}
        </span>

        {tasks.length > 0 && (
          <span
            className="
              w-2
              h-2

              rounded-full

              bg-blue-600
            "
          />
        )}
      </div>

      {/* Tasks */}
      <div className="mt-3 space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`
              px-2
              py-1

              rounded-lg

              text-xs
              font-medium

              truncate

              ${
                task.priority ===
                "High"
                  ? `
                    bg-red-100
                    text-red-700
                  `
                  : task.priority ===
                    "Medium"
                  ? `
                    bg-yellow-100
                    text-yellow-700
                  `
                  : `
                    bg-green-100
                    text-green-700
                  `
              }
            `}
          >
            {task.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarDay;