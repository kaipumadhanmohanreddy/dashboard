const AuthLayout = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <div
      className="
        min-h-screen
        grid
        lg:grid-cols-2
        bg-gray-100
        dark:bg-gray-950
      "
    >
      {/* Left Side */}
      <div
        className="
          hidden
          lg:flex
          flex-col
          justify-center
          px-20

          bg-gradient-to-br
          from-blue-600
          to-indigo-700

          text-white
        "
      >
        <h1
          className="
            text-5xl
            font-bold
            leading-tight
          "
        >
          Productivity Dashboard
        </h1>

        <p
          className="
            mt-6
            text-lg
            text-blue-100
            leading-relaxed
          "
        >
          Manage tasks, notes, analytics,
          and productivity workflows
          with a modern SaaS dashboard.
        </p>
      </div>

      {/* Right Side */}
      <div
        className="
          flex
          items-center
          justify-center
          p-6
        "
      >
        <div className="w-full max-w-md">
          {/* Heading */}
          <div className="mb-8">
            <h2
              className="
                text-4xl
                font-bold
                text-gray-900
                dark:text-white
              "
            >
              {title}
            </h2>

            <p
              className="
                mt-3
                text-gray-500
                dark:text-gray-400
              "
            >
              {subtitle}
            </p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;