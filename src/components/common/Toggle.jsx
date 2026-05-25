const Toggle = ({
  checked,
  onChange,
}) => {
  return (
    <button
      onClick={onChange}
      className={`
        relative

        w-14
        h-8

        rounded-full

        transition-all

        ${
          checked
            ? `
              bg-blue-600
            `
            : `
              bg-gray-300
              dark:bg-gray-700
            `
        }
      `}
    >
      <div
        className={`
          absolute
          top-1

          w-6
          h-6

          rounded-full

          bg-white

          transition-all

          ${
            checked
              ? `
                translate-x-7
              `
              : `
                translate-x-1
              `
          }
        `}
      />
    </button>
  );
};

export default Toggle;