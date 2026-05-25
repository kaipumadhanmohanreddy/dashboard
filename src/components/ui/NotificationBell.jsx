import { Bell } from "lucide-react";

const NotificationBell = () => {
  return (
    <button
      className="
        relative
        p-3
        rounded-xl
        hover:bg-gray-100
        transition-all
      "
    >
      <Bell size={22} />

      <span
        className="
          absolute
          top-2
          right-2
          w-2
          h-2
          bg-red-500
          rounded-full
        "
      />
    </button>
  );
};

export default NotificationBell;