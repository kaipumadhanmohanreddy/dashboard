const TaskSkeleton = () => {
  return (
    <div
      className="
        animate-pulse

        bg-white
        dark:bg-gray-900

        border
        border-gray-200
        dark:border-gray-800

        rounded-3xl

        p-6
      "
    >
      <div
        className="
          h-5
          w-40

          rounded

          bg-gray-200
          dark:bg-gray-700
        "
      />

      <div
        className="
          mt-4

          h-4
          w-full

          rounded

          bg-gray-200
          dark:bg-gray-700
        "
      />

      <div
        className="
          mt-2

          h-4
          w-2/3

          rounded

          bg-gray-200
          dark:bg-gray-700
        "
      />

      <div
        className="
          mt-6

          flex
          gap-3
        "
      >
        <div
          className="
            h-8
            w-20

            rounded-full

            bg-gray-200
            dark:bg-gray-700
          "
        />

        <div
          className="
            h-8
            w-20

            rounded-full

            bg-gray-200
            dark:bg-gray-700
          "
        />
      </div>
    </div>
  );
};

export default TaskSkeleton;