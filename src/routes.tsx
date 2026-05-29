import { createBrowserRouter, Navigate } from "react-router-dom";

import PetsPage from "./pages/PetsPage";
import PetDetailsPage from "./pages/PetDetailsPage";
import AboutPage from "./pages/AboutPage";
import AppLayout from "./layout/AppLayout";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [{
      path: "/",
      element: <Navigate to="/pets" replace />,
    },
    {
      path: "/pets",
      element: <PetsPage />,
    },
    {
      path: "/pets/:id",
      element: <PetDetailsPage />,
    },
    {
      path: "/about",
      element: <AboutPage />,
    },]
  }
]);