const AnalyticsCard = ({
  title,
  value,
  growth,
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
      <p
        className="
          text-sm
          font-medium

          text-gray-500
          dark:text-gray-400
        "
      >
        {title}
      </p>

      <div
        className="
          mt-4

          flex
          items-end
          justify-between
        "
      >
        <h2
          className="
            text-4xl
            font-bold

            text-gray-900
            dark:text-white
          "
        >
          {value}
        </h2>

        <span
          className="
            px-3
            py-1

            rounded-full

            bg-green-100
            dark:bg-green-900/30

            text-green-700
            dark:text-green-400

            text-sm
            font-medium
          "
        >
          {growth}
        </span>
      </div>
    </div>
  );
};

export default AnalyticsCard;