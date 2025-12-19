import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { BackOffice } from "./screens/BackOffice";
import { Cyber } from "./screens/Cyber";
import { DataAnalytics } from "./screens/DataAnalytics";
import { FinancialTech } from "./screens/FinancialTech";
import { Home } from "./screens/Home";
import { Manufacturing } from "./screens/Manufacturing";
import { Marketing } from "./screens/Marketing";
import { Operations } from "./screens/Operations";
import { Technology } from "./screens/Technology";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <Home />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/cyber",
    element: <Cyber />,
  },
  {
    path: "/back-office",
    element: <BackOffice />,
  },
  {
    path: "/manufacturing",
    element: <Manufacturing />,
  },
  {
    path: "/data-u38-analytics",
    element: <DataAnalytics />,
  },
  {
    path: "/operations",
    element: <Operations />,
  },
  {
    path: "/marketing",
    element: <Marketing />,
  },
  {
    path: "/financial-tech",
    element: <FinancialTech />,
  },
  {
    path: "/technology",
    element: <Technology />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
