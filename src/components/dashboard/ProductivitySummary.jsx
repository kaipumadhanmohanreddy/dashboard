const ProductivitySummary =
  () => {
    return (
      <div
        className="
          bg-gradient-to-br
          from-blue-600
          to-indigo-700

          rounded-3xl

          p-8

          text-white
        "
      >
        <h2
          className="
            text-3xl
            font-bold
          "
        >
          Productivity Score
        </h2>

        <p
          className="
            mt-4

            text-blue-100
            leading-relaxed
          "
        >
          You are performing better than
          78% of users this week.
        </p>

        <div className="mt-8">
          <div
            className="
              w-32
              h-32

              rounded-full

              border-[10px]
              border-white/30

              flex
              items-center
              justify-center

              text-4xl
              font-bold
            "
          >
            87%
          </div>
        </div>
      </div>
    );
  };

export default ProductivitySummary;