const NoteSkeleton = () => {
  return (
    <div
      className="
        animate-pulse

        h-[240px]

        rounded-3xl

        bg-white
        dark:bg-gray-900

        border
        border-gray-200
        dark:border-gray-800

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
          mt-6

          h-4
          w-full

          rounded

          bg-gray-200
          dark:bg-gray-700
        "
      />

      <div
        className="
          mt-3

          h-4
          w-5/6

          rounded

          bg-gray-200
          dark:bg-gray-700
        "
      />

      <div
        className="
          mt-3

          h-4
          w-2/3

          rounded

          bg-gray-200
          dark:bg-gray-700
        "
      />

      <div
        className="
          mt-10

          flex
          gap-3
        "
      >
        <div
          className="
            h-9
            w-20

            rounded-xl

            bg-gray-200
            dark:bg-gray-700
          "
        />

        <div
          className="
            h-9
            w-20

            rounded-xl

            bg-gray-200
            dark:bg-gray-700
          "
        />
      </div>
    </div>
  );
};

export default NoteSkeleton;