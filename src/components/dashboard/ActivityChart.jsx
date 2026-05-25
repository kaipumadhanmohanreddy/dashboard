import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const ActivityChart = ({
  data,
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
      "
    >
      {/* Heading */}
      <div className="mb-8">
        <h2
          className="
            text-2xl
            font-bold

            text-gray-900
            dark:text-white
          "
        >
          Weekly Productivity
        </h2>

        <p
          className="
            mt-2
            text-gray-500
            dark:text-gray-400
          "
        >
          Productivity overview for this week
        </p>
      </div>

      {/* Chart */}
      <div className="h-[320px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <AreaChart data={data}>
            <XAxis
              dataKey="name"
              stroke="#9CA3AF"
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="productivity"
              stroke="#2563EB"
              fill="#3B82F6"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ActivityChart;