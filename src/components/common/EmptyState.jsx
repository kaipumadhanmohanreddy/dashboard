const EmptyState = ({
  icon,
  title,
  description,
}) => {
  return (
    <div
      className="
        rounded-3xl

        border
        border-dashed
        border-gray-300
        dark:border-gray-700

        bg-white
        dark:bg-gray-900

        p-12

        text-center
      "
    >
      <div
        className="
          flex
          justify-center
        "
      >
        {icon}
      </div>

      <h2
        className="
          mt-6

          text-2xl
          font-bold

          text-gray-900
          dark:text-white
        "
      >
        {title}
      </h2>

      <p
        className="
          mt-3

          text-gray-500
          dark:text-gray-400
        "
      >
        {description}
      </p>
    </div>
  );
};

export default EmptyState;