const Card = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`
        bg-white
        dark:bg-gray-900

        border
        border-gray-200
        dark:border-gray-800

        rounded-3xl

        shadow-sm

        p-6

        transition-all
        duration-300

        hover:shadow-lg

        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;