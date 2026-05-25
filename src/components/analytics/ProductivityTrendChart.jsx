import Card from "../common/Card";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const ProductivityTrendChart = ({
  data,
}) => {
  return (
    <Card className="h-[400px]">
      <h2
        className="
          text-xl
          font-bold
          mb-6
        "
      >
        Productivity Trend
      </h2>

      <ResponsiveContainer
        width="100%"
        height="85%"
      >
        <AreaChart data={data}>
          <XAxis dataKey="day" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            fill="#93c5fd"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default ProductivityTrendChart;