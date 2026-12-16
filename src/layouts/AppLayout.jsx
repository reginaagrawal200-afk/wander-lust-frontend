import React from "react";
import { Outlet } from "react-router-dom";
import AppNavbar from "../components/common/AppNavbar";
import AppFooter from "./AppFooter";

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <AppNavbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <AppFooter />
    </div>
  );
};

export default AppLayout;
