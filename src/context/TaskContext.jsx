import {
  createContext,
  useContext,
  useState,
} from "react";

const TaskContext =
  createContext();

export const TaskProvider = ({
  children,
}) => {
  const [tasks, setTasks] =
    useState([]);

  /* =========================
     Add Task
  ========================= */

  const addTask = (task) => {
    const newTask = {
      id: Date.now(),

      completed: false,

      createdAt:
        new Date().toISOString(),

      ...task,
    };

    setTasks((prev) => [
      ...prev,
      newTask,
    ]);
  };

  /* =========================
     Delete Task
  ========================= */

  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter(
        (task) => task.id !== id
      )
    );
  };

  /* =========================
     Toggle Complete
  ========================= */

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed:
                !task.completed,
            }
          : task
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,

        addTask,
        deleteTask,
        toggleTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  return useContext(TaskContext);
};