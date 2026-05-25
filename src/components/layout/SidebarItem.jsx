import { NavLink } from "react-router-dom";

const SidebarItem = ({
  to,
  icon: Icon,
  title,
  onClick,
}) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `
          flex
          items-center
          gap-3
          px-4
          py-3
          rounded-xl
          transition-all
          duration-300
          font-medium

          ${
            isActive
              ? "bg-blue-600 text-white shadow-md"
              : "text-gray-700 hover:bg-gray-100"
          }
        `
      }
    >
      <Icon size={20} />

      <span>{title}</span>
    </NavLink>
  );
};

export default SidebarItem;