import StatsCard from "../components/dashboard/StatsCard";

import ActivityChart from "../components/dashboard/ActivityChart";

import RecentTasks from "../components/dashboard/RecentTasks";

import ProductivitySummary from "../components/dashboard/ProductivitySummary";

import { useTasks } from "../context/TaskContext";

const Dashboard = () => {
  const { tasks } = useTasks();

  /* =========================
     Dynamic Statistics
  ========================= */

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = tasks.filter((task) => !task.completed).length;

  const highPriorityTasks = tasks.filter(
    (task) => task.priority === "High",
  ).length;

  const totalTasks = tasks.length;

  /* =========================
     Stats Cards
  ========================= */

  const statsData = [
    {
      id: 1,
      title: "Total Tasks",
      value: totalTasks,
    },

    {
      id: 2,
      title: "Completed",
      value: completedTasks,
    },

    {
      id: 3,
      title: "Pending",
      value: pendingTasks,
    },

    {
      id: 4,
      title: "High Priority",
      value: highPriorityTasks,
    },
  ];

  /* =========================
     Chart Data
  ========================= */

  const productivityData = [
    {
      day: "Mon",
      completed: 2,
    },

    {
      day: "Tue",
      completed: 4,
    },

    {
      day: "Wed",
      completed: 1,
    },

    {
      day: "Thu",
      completed: 6,
    },

    {
      day: "Fri",
      completed: completedTasks,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section
        className="
          bg-gradient-to-r
          from-blue-600
          to-indigo-700

          rounded-3xl

          p-6
          md:p-8

          text-white
        "
      >
        <h1
          className="
            text-3xl
            md:text-4xl

            font-bold
          "
        >
          Welcome back, Madhan 👋
        </h1>

        <p
          className="
            mt-3

            text-blue-100

            max-w-2xl

            text-sm
            md:text-base
          "
        >
          Track productivity, manage tasks, and analyze workflow performance
          from one powerful dashboard.
        </p>
      </section>

      {/* Statistics */}
      <section
        className="
    grid
    grid-cols-1
    md:grid-cols-2
    xl:grid-cols-4

    gap-6
  "
      >
        {statsData.map((item) => (
          <StatsCard key={item.id} title={item.title} value={item.value} />
        ))}
      </section>

      {/* Analytics */}
      <section
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-6
        "
      >
        {/* Activity Chart */}
        <div className="xl:col-span-2">
          <ActivityChart data={productivityData} />
        </div>

        {/* Productivity Summary */}
        <ProductivitySummary
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          pendingTasks={pendingTasks}
        />
      </section>

      {/* Recent Tasks */}
      <section>
        <RecentTasks tasks={tasks.slice(0, 5)} />
      </section>
    </div>
  );
};

export default Dashboard;
