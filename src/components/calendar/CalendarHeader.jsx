import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const CalendarHeader = ({
  currentMonth,
}) => {
  return (
    <div
      className="
        flex
        items-center
        justify-between

        mb-8
      "
    >
      {/* Left */}
      <div>
        <h1
          className="
            text-4xl
            font-bold

            text-gray-900
            dark:text-white
          "
        >
          Calendar
        </h1>

        <p
          className="
            mt-2

            text-gray-500
            dark:text-gray-400
          "
        >
          Manage your productivity
          schedule and deadlines.
        </p>
      </div>

      {/* Navigation */}
      <div
        className="
          flex
          items-center
          gap-3
        "
      >
        <button
          className="
            w-11
            h-11

            rounded-2xl

            bg-white
            dark:bg-gray-900

            border
            border-gray-200
            dark:border-gray-800

            flex
            items-center
            justify-center
          "
        >
          <ChevronLeft size={20} />
        </button>

        <div
          className="
            px-5
            py-3

            rounded-2xl

            bg-white
            dark:bg-gray-900

            border
            border-gray-200
            dark:border-gray-800

            font-semibold

            text-gray-900
            dark:text-white
          "
        >
          {currentMonth}
        </div>

        <button
          className="
            w-11
            h-11

            rounded-2xl

            bg-white
            dark:bg-gray-900

            border
            border-gray-200
            dark:border-gray-800

            flex
            items-center
            justify-center
          "
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;