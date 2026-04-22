import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AppLayout from "./pages/layout";

import Login from "./pages/login";
import Signup from "./pages/signup";
import Links from "./pages/links";
import Profile from "./pages/profile";
import Preview from "./pages/preview";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/sign-up",
    element: <Signup />,
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Login />,
      },
      {
        path: "/links",
        element: <Links />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/preview",
        element: <Preview />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
