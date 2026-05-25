import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-6xl font-bold">404</h1>

      <p className="text-gray-500">
        Page Not Found
      </p>

      <Link
        to="/login"
        className="px-5 py-2 bg-black text-white rounded-lg"
      >
        Go Back
      </Link>
    </div>
  );
};

export default NotFound;