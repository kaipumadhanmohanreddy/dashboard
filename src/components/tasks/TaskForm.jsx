import {
  useState,
} from "react";

import Input from "../common/Input";

import Button from "../common/Button";

const TaskForm = ({
  onAddTask,
}) => {
  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      priority: "Medium",
      category: "",
      dueDate: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description
    ) {
      return;
    }

    onAddTask({
      ...formData,
      id: Date.now(),
      status: "Pending",
      createdAt:
        new Date().toISOString(),
    });

    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      category: "",
      dueDate: "",
    });
  };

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
      <h2
        className="
          text-2xl
          font-bold

          text-gray-900
          dark:text-white

          mb-6
        "
      >
        Create Task
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <Input
          label="Task Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
        />

        {/* Description */}
        <div className="space-y-2">
          <label
            className="
              text-sm
              font-medium

              text-gray-700
              dark:text-gray-300
            "
          >
            Description
          </label>

          <textarea
            name="description"
            value={
              formData.description
            }
            onChange={handleChange}
            rows={4}
            placeholder="Enter task description"
            className="
              w-full

              px-4
              py-3

              rounded-2xl

              border
              border-gray-300
              dark:border-gray-700

              bg-white
              dark:bg-gray-800

              text-gray-900
              dark:text-white

              outline-none
            "
          />
        </div>

        {/* Grid */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-4
          "
        >
          {/* Priority */}
          <select
            name="priority"
            value={
              formData.priority
            }
            onChange={handleChange}
            className="
              px-4
              py-3

              rounded-2xl

              border
              border-gray-300
              dark:border-gray-700

              bg-white
              dark:bg-gray-800

              text-gray-900
              dark:text-white
            "
          >
            <option>
              High
            </option>

            <option>
              Medium
            </option>

            <option>
              Low
            </option>
          </select>

          {/* Category */}
          <Input
            name="category"
            value={
              formData.category
            }
            onChange={handleChange}
            placeholder="Category"
          />

          {/* Date */}
          <Input
            type="date"
            name="dueDate"
            value={
              formData.dueDate
            }
            onChange={handleChange}
          />
        </div>

        <Button
          type="submit"
          className="w-full"
        >
          Add Task
        </Button>
      </form>
    </div>
  );
};

export default TaskForm;