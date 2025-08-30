import { createBrowserRouter } from "react-router";
import Layout from "./components/layout/Layout";
import DashboardPage from "./pages/DashboardPage";
import MapPage from "./pages/Map/MapPage";
import PageNotFound from "./pages/Error/PageNotFound";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/map", element: <MapPage /> },
    ],
  },
  {
    path: "*", // Catch-all 404 route
    element: <PageNotFound />,
  },
]);
