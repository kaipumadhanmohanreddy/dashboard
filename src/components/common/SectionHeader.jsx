const SectionHeader = ({
  title,
  description,
  action,
}) => {
  return (
    <div
      className="
        flex
        flex-col
        md:flex-row

        md:items-center
        md:justify-between

        gap-4
      "
    >
      <div>
        <h1
          className="
            text-3xl
            md:text-4xl

            font-bold

            text-gray-900
            dark:text-white
          "
        >
          {title}
        </h1>

        {description && (
          <p
            className="
              mt-2

              text-gray-500
              dark:text-gray-400
            "
          >
            {description}
          </p>
        )}
      </div>

      {action && (
        <div>{action}</div>
      )}
    </div>
  );
};

export default SectionHeader;