import CalendarDay from "./CalendarDay";

const CalendarGrid = ({
  tasks,
}) => {
  const days = Array.from(
    { length: 31 },
    (_, i) => i + 1
  );

  const weekdays = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  return (
    <div
      className="
        bg-white
        dark:bg-gray-900

        border
        border-gray-200
        dark:border-gray-800

        rounded-3xl

        p-6
      "
    >
      {/* Weekdays */}
      <div
        className="
          grid
          grid-cols-7
          gap-4

          mb-4
        "
      >
        {weekdays.map((day) => (
          <div
            key={day}
            className="
              text-center

              text-sm
              font-semibold

              text-gray-500
            "
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days */}
      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-7

          gap-4
        "
      >
        {days.map((day) => {
          const dayTasks =
            tasks.filter(
              (task) =>
                task.dueDate ===
                day
            );

          return (
            <CalendarDay
              key={day}
              day={day}
              tasks={dayTasks}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;