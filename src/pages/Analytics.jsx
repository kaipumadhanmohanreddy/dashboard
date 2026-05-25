import PageHeader from "../components/common/PageHeader";

import AnalyticsCard from "../components/analytics/AnalyticsCard";

import ProductivityTrendChart from "../components/analytics/ProductivityTrendChart";

import CompletionTrendChart from "../components/analytics/CompletionTrendChart";

import CategoryPieChart from "../components/analytics/CategoryPieChart";

import {
  analyticsCards,
  productivityTrendData,
  completionTrendData,
  categoryData,
} from "../data/analyticsData";

const Analytics = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <PageHeader
        title="Analytics"
        subtitle="Track productivity insights and performance"
      />

      {/* Analytics Cards */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-6
        "
      >
        {analyticsCards.map((item) => (
          <AnalyticsCard
            key={item.title}
            title={item.title}
            value={item.value}
            change={item.change}
          />
        ))}
      </div>

      {/* Charts */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-6
        "
      >
        <ProductivityTrendChart data={productivityTrendData} />

        <CompletionTrendChart data={completionTrendData} />
      </div>

      {/* Pie Chart */}
      <CategoryPieChart data={categoryData} />
    </div>
  );
};

export default Analytics;
