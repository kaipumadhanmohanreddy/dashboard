import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

const CompletionTrendChart = ({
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
      "
    >
      <div className="mb-8">
        <h2
          className="
            text-2xl
            font-bold

            text-gray-900
            dark:text-white
          "
        >
          Task Completion Trend
        </h2>
      </div>

      <div className="h-[320px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>
            <XAxis
              dataKey="week"
              stroke="#9CA3AF"
            />

            <Tooltip />

            <Bar
              dataKey="completed"
              radius={[12, 12, 0, 0]}
              fill="#6366F1"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CompletionTrendChart;