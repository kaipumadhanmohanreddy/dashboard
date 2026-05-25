import { useEffect, useState } from "react";

import TaskForm from "../components/tasks/TaskForm";

import TaskFilters from "../components/tasks/TaskFilters";

import TaskCard from "../components/tasks/TaskCard";

import EmptyTasks from "../components/tasks/EmptyTasks";

import TaskSkeleton from "../components/tasks/TaskSkeleton";

import { initialTasks } from "../data/tasksData";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  // Fake Loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setTasks(initialTasks);

      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Add Task
  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Complete Task
  const handleCompleteTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: "Completed",
            }
          : task,
      ),
    );
  };

  // Filtered Tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter = filter === "All" ? true : task.status === filter;

    return matchesSearch && matchesFilter;
  });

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
          Task Management
        </h1>

        <p
          className="
            mt-3

            text-gray-500
            dark:text-gray-400
          "
        >
          Organize and manage your productivity workflow.
        </p>
      </div>

      {/* Form */}
      <TaskForm onAddTask={handleAddTask} />

      {/* Filters */}
      <TaskFilters
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
      />

      {/* Loading */}
      {loading ? (
        <div
          className="
            grid
            grid-cols-1
            xl:grid-cols-2
            gap-6
          "
        >
          <TaskSkeleton />
          <TaskSkeleton />
          <TaskSkeleton />
        </div>
      ) : filteredTasks.length === 0 ? (
        <EmptyTasks />
      ) : (
        <div
          className="
            grid
            grid-cols-1
            xl:grid-cols-2
            gap-6
          "
        >
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDeleteTask}
              onComplete={handleCompleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
