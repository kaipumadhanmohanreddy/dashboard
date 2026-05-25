const ProductivityInsights =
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
          Productivity Insights
        </h2>

        <p
          className="
            mt-4

            text-blue-100
            leading-relaxed
          "
        >
          Your productivity increased by
          14% this week. Most productive
          day: Friday.
        </p>

        <div className="mt-8 space-y-4">
          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <span>
              Focus Score
            </span>

            <span className="font-bold">
              91%
            </span>
          </div>

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <span>
              Tasks Completed
            </span>

            <span className="font-bold">
              58
            </span>
          </div>

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <span>
              Weekly Streak
            </span>

            <span className="font-bold">
              12 Days
            </span>
          </div>
        </div>
      </div>
    );
  };

export default ProductivityInsights;