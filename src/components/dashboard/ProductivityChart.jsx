import Card from "../common/Card";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
} from "recharts";

const ProductivityChart = ({
  data,
}) => {
  return (
    <Card className="h-[400px]">
      <div
        className="
          flex
          items-center
          justify-between
          mb-6
        "
      >
        <h2
          className="
            text-xl
            font-bold
            text-gray-800
          "
        >
          Weekly Productivity
        </h2>
      </div>

      <ResponsiveContainer
        width="100%"
        height="90%"
      >
        <LineChart data={data}>
          <XAxis dataKey="day" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="productivity"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default ProductivityChart;