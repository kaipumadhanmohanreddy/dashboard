const StatsCard = ({
  title,
  value,
}) => {
  return (
    <div
      className="
        bg-[#081028]

        border
        border-gray-800

        rounded-3xl

        p-6

        min-h-[140px]

        flex
        flex-col
        justify-between
      "
    >
      <p
        className="
          text-sm
          text-gray-400
        "
      >
        {title}
      </p>

      <h2
        className="
          text-4xl
          font-bold

          text-white
        "
      >
        {value}
      </h2>
    </div>
  );
};

export default StatsCard;