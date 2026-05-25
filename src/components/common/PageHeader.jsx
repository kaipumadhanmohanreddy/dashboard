const PageHeader = ({
  title,
  subtitle,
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
        mb-8
      "
    >
      <div>
        <h1
          className="
            text-3xl
            font-bold
            text-gray-800
          "
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="
              mt-1
              text-gray-500
            "
          >
            {subtitle}
          </p>
        )}
      </div>

      {action && action}
    </div>
  );
};

export default PageHeader;