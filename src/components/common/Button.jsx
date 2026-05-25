import clsx from "clsx";

const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  ...props
}) => {
  const baseStyles = `
    inline-flex
    items-center
    justify-center

    rounded-2xl

    font-semibold

    transition-all
    duration-200

    focus:outline-none
    focus:ring-2
    focus:ring-offset-2

    disabled:opacity-50
    disabled:cursor-not-allowed
  `;

  const variants = {
    primary: `
      bg-blue-600
      hover:bg-blue-700

      text-white

      shadow-md
      hover:shadow-lg

      focus:ring-blue-500
    `,

    secondary: `
      bg-gray-100
      dark:bg-gray-800

      hover:bg-gray-200
      dark:hover:bg-gray-700

      text-gray-900
      dark:text-white
    `,

    danger: `
      bg-red-600
      hover:bg-red-700

      text-white
    `,

    success: `
      bg-green-600
      hover:bg-green-700

      text-white
    `,

    outline: `
      border
      border-gray-300
      dark:border-gray-700

      bg-transparent

      hover:bg-gray-100
      dark:hover:bg-gray-800

      text-gray-900
      dark:text-white
    `,
  };

  const sizes = {
    sm: `
      px-3
      py-2

      text-sm
    `,

    md: `
      px-5
      py-3

      text-sm
    `,

    lg: `
      px-6
      py-4

      text-base
    `,
  };

  return (
    <button
      type={type}
      disabled={
        disabled || loading
      }
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <div
          className="
            w-5
            h-5

            border-2
            border-white/40
            border-t-white

            rounded-full

            animate-spin
          "
        />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;