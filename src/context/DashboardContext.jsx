import {
  createContext,
  useContext,
  useState,
} from "react";

const DashboardContext =
  createContext();

export const DashboardProvider = ({
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <DashboardContext.Provider
      value={{
        sidebarOpen,
        setSidebarOpen,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard =
  () => useContext(DashboardContext);