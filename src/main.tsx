import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./pages/layout"; 
import Login from "./pages/login";
import Signup from "./pages/signup";
import Links from "./pages/links";
import Profile from "./pages/profile";
import Preview from "./pages/preview";

const router = createBrowserRouter([
  {
    path: "/Login",
    element: <Login />,
  },
  {
    path: "/Sign-up",
    element: <Signup />,
  },
  {
    element: <Layout />, 
    children: [
      {
        path: "/", 
        element: <Login />,
      },
      {
        path: "/Links",
        element: <Links />,
      },
      {
        path: "/Profile",
        element: <Profile />,
      },
      {
        path: "/Preview",
        element: <Preview />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);