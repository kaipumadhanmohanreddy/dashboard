import {
  useState,
} from "react";

import Input from "../components/common/Input";

import Button from "../components/common/Button";

const NoteForm = ({
  onAddNote,
}) => {
  const [formData, setFormData] =
    useState({
      title: "",
      content: "",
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
      !formData.content
    ) {
      return;
    }

    onAddNote({
      id: Date.now(),
      ...formData,
      pinned: false,
      createdAt:
        new Date().toLocaleDateString(),
    });

    setFormData({
      title: "",
      content: "",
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
        Create Note
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Title */}
        <Input
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter note title"
        />

        {/* Content */}
        <div className="space-y-2">
          <label
            className="
              text-sm
              font-medium

              text-gray-700
              dark:text-gray-300
            "
          >
            Content
          </label>

          <textarea
            name="content"
            value={
              formData.content
            }
            onChange={handleChange}
            rows={5}
            placeholder="Write your note..."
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

        <Button
          type="submit"
          className="w-full"
        >
          Add Note
        </Button>
      </form>
    </div>
  );
};

export default NoteForm;