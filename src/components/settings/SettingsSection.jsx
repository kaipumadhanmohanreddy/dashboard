const SettingsSection = ({
  title,
  description,
  children,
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
      {/* Header */}
      <div className="mb-8">
        <h2
          className="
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
            mt-2

            text-gray-500
            dark:text-gray-400
          "
        >
          {description}
        </p>
      </div>

      {children}
    </div>
  );
};

export default SettingsSection;