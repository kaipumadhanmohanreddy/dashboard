const TypingIndicator = () => {
  return (
    <div
      className="
        flex
        items-center
        gap-2
        px-4
        py-3
        w-fit
        rounded-2xl
        bg-white
        dark:bg-gray-800
        border
        border-gray-200
        dark:border-gray-700
      "
    >
      <div
        className="
          w-2
          h-2
          rounded-full
          bg-gray-400
          animate-bounce
        "
      />

      <div
        className="
          w-2
          h-2
          rounded-full
          bg-gray-400
          animate-bounce
          delay-100
        "
      />

      <div
        className="
          w-2
          h-2
          rounded-full
          bg-gray-400
          animate-bounce
          delay-200
        "
      />
    </div>
  );
};

export default TypingIndicator;