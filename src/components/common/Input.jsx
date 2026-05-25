import { Eye, EyeOff } from "lucide-react";

const Input = ({
  label,
  error,
  icon,
  type = "text",
  showPassword,
  autoComplete = "off",
  togglePassword,
  className = "",
  ...props
}) => {
  return (
    <div className="space-y-2">
      {/* Label */}
      {label && (
        <label
          className="
            block

            text-sm
            font-semibold

            text-gray-700
            dark:text-gray-300
          "
        >
          {label}
        </label>
      )}

      {/* Input Wrapper */}
      <div className="relative">
        {/* Left Icon */}
        {icon && (
          <div
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2

              text-gray-400
            "
          >
            {icon}
          </div>
        )}

        {/* Input */}
        <input
          type={showPassword ? "text" : type}
          autoComplete={type === "password" ? "current-password" : "off"}
          className={`
            w-full

            rounded-2xl

            border

            bg-white
            dark:bg-gray-900

            px-4
            py-3

            ${icon ? "pl-12" : ""}

            ${type === "password" ? "pr-12" : ""}

            text-gray-900
            dark:text-white

            placeholder:text-gray-400

            outline-none

            transition-all
            duration-200

            ${
              error
                ? `
                  border-red-500
                  focus:ring-2
                  focus:ring-red-500
                `
                : `
                  border-gray-300
                  dark:border-gray-700

                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-500/20
                `
            }

            ${className}
          `}
          {...props}
        />

        {/* Password Toggle */}
        {type === "password" && (
          <button
            type="button"
            onClick={togglePassword}
            className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2

              text-gray-400
              hover:text-gray-600
            "
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {/* Error */}
      {error && (
        <p
          className="
            text-sm
            text-red-500
          "
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
