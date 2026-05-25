const AuthCard = ({
  children,
}) => {
  return (
    <div
      className="
        bg-white
        dark:bg-gray-900

        border
        border-gray-200
        dark:border-gray-800

        rounded-3xl
        p-8

        shadow-xl
      "
    >
      {children}
    </div>
  );
};

export default AuthCard;