import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = () => {
  return (
    <div
      className="
        min-h-screen
        bg-[#020817]
      "
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div
        className="
          lg:ml-64

          min-h-screen

          flex
          flex-col
        "
      >
        {/* Navbar */}
        <Navbar />

        {/* Pages */}
        <main
          className="
            flex-1

            p-4
            md:p-6

            overflow-x-hidden
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;