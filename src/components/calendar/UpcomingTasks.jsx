const UpcomingTasks = ({
  tasks,
}) => {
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
      <h2
        className="
          text-2xl
          font-bold

          text-gray-900
          dark:text-white

          mb-6
        "
      >
        Upcoming Tasks
      </h2>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="
              p-4

              rounded-2xl

              bg-gray-50
              dark:bg-gray-800
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <h3
                className="
                  font-semibold

                  text-gray-900
                  dark:text-white
                "
              >
                {task.title}
              </h3>

              <span
                className="
                  text-sm

                  text-gray-500
                "
              >
                {task.dueDate} May
              </span>
            </div>

            <div className="mt-3">
              <span
                className={`
                  px-3
                  py-1

                  rounded-full

                  text-xs
                  font-medium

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
                {task.priority}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingTasks;