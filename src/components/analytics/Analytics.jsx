import AnalyticsCard from "../components/analytics/AnalyticsCard";

import ProductivityChart from "../components/analytics/ProductivityChart";

import CompletionTrendChart from "../components/analytics/CompletionTrendChart";

import CategoryChart from "../components/analytics/CategoryChart";

import ProductivityInsights from "../components/analytics/ProductivityInsights";

import {
  analyticsCards,
  productivityData,
  completionTrendData,
  categoryData,
} from "../data/analyticsData";

const Analytics = () => {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <h1
          className="
            text-4xl
            font-bold

            text-gray-900
            dark:text-white
          "
        >
          Analytics
        </h1>

        <p
          className="
            mt-3

            text-gray-500
            dark:text-gray-400
          "
        >
          Analyze productivity, task
          completion, and workflow
          efficiency.
        </p>
      </div>

      {/* Cards */}
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
      >
        {analyticsCards.map(
          (card) => (
            <AnalyticsCard
              key={card.id}
              title={card.title}
              value={card.value}
              growth={card.growth}
            />
          )
        )}
      </div>

      {/* Main Grid */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-6
        "
      >
        {/* Productivity */}
        <div className="xl:col-span-2">
          <ProductivityChart
            data={productivityData}
          />
        </div>

        {/* Insights */}
        <ProductivityInsights />
      </div>

      {/* Bottom Charts */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-6
        "
      >
        <CompletionTrendChart
          data={completionTrendData}
        />

        <CategoryChart
          data={categoryData}
        />
      </div>
    </div>
  );
};

export default Analytics;