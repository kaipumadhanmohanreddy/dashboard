import {
  Calendar,
  Trash2,
  Pencil,
  CheckCircle2,
} from "lucide-react";

const TaskCard = ({
  task,
  onDelete,
  onComplete,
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

        shadow-sm

        transition-all
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {/* Top */}
      <div
        className="
          flex
          items-start
          justify-between
          gap-4
        "
      >
        <div>
          <h2
            className="
              text-xl
              font-bold

              text-gray-900
              dark:text-white
            "
          >
            {task.title}
          </h2>

          <p
            className="
              mt-3

              text-gray-500
              dark:text-gray-400
            "
          >
            {task.description}
          </p>
        </div>

        {/* Priority */}
        <span
          className={`
            px-3
            py-1

            rounded-full

            text-sm
            font-medium

            ${
              task.priority ===
              "High"
                ? `
                  bg-red-100
                  text-red-600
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

      {/* Bottom */}
      <div
        className="
          mt-8

          flex
          flex-wrap
          items-center
          justify-between
          gap-4
        "
      >
        {/* Left */}
        <div
          className="
            flex
            flex-wrap
            items-center
            gap-3
          "
        >
          {/* Status */}
          <span
            className="
              px-3
              py-1

              rounded-full

              bg-blue-100
              dark:bg-blue-900/30

              text-blue-700
              dark:text-blue-400

              text-sm
            "
          >
            {task.status}
          </span>

          {/* Category */}
          <span
            className="
              px-3
              py-1

              rounded-full

              bg-gray-100
              dark:bg-gray-800

              text-gray-700
              dark:text-gray-300

              text-sm
            "
          >
            {task.category}
          </span>

          {/* Due Date */}
          <div
            className="
              flex
              items-center
              gap-2

              text-sm

              text-gray-500
            "
          >
            <Calendar size={16} />

            {task.dueDate}
          </div>
        </div>

        {/* Actions */}
        <div
          className="
            flex
            items-center
            gap-2
          "
        >
          <button
            onClick={() =>
              onComplete(task.id)
            }
            className="
              w-10
              h-10

              rounded-xl

              bg-green-100
              text-green-600

              flex
              items-center
              justify-center
            "
          >
            <CheckCircle2 size={18} />
          </button>

          <button
            className="
              w-10
              h-10

              rounded-xl

              bg-blue-100
              text-blue-600

              flex
              items-center
              justify-center
            "
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() =>
              onDelete(task.id)
            }
            className="
              w-10
              h-10

              rounded-xl

              bg-red-100
              text-red-600

              flex
              items-center
              justify-center
            "
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;