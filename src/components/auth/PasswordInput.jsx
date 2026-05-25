import { useState } from "react";

import {
  Eye,
  EyeOff,
} from "lucide-react";

const PasswordInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
}) => {
  const [showPassword, setShowPassword] =
    useState(false);

  return (
    <div className="space-y-2">
      {/* Label */}
      <label
        className="
          text-sm
          font-medium
          text-gray-700
          dark:text-gray-300
        "
      >
        {label}
      </label>

      {/* Input Wrapper */}
      <div className="relative">
        <input
          type={
            showPassword
              ? "text"
              : "password"
          }
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="
            w-full
            px-4
            py-3
            pr-12
            rounded-2xl

            border
            border-gray-300
            dark:border-gray-700

            bg-white
            dark:bg-gray-800

            text-gray-900
            dark:text-white

            placeholder:text-gray-400
            dark:placeholder:text-gray-500

            outline-none
            focus:border-blue-500

            transition-all
          "
        />

        {/* Toggle */}
        <button
          type="button"
          onClick={() =>
            setShowPassword(
              !showPassword
            )
          }
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2

            text-gray-500
            dark:text-gray-400
          "
        >
          {showPassword ? (
            <EyeOff size={20} />
          ) : (
            <Eye size={20} />
          )}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;