import Card from "../common/Card";

const RecentTasks = ({
  tasks,
}) => {
  return (
    <Card>
      <div
        className="
          flex
          items-center
          justify-between
          mb-6
        "
      >
        <h2
          className="
            text-xl
            font-bold
          "
        >
          Recent Tasks
        </h2>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="
              flex
              items-center
              justify-between
              border-b
              border-gray-100
              pb-3
            "
          >
            <div>
              <h3
                className="
                  font-medium
                  text-gray-800
                "
              >
                {task.title}
              </h3>
            </div>

            <span
              className="
                text-sm
                px-3
                py-1
                rounded-full
                bg-blue-100
                text-blue-600
              "
            >
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecentTasks;