import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Login from "./components/auth/login";
import Header from "./components/client/header";
import Register from "./components/auth/register";
import HomeLayout from "./layouts/home.layout";

const App = () => {
  const router = createBrowserRouter([
    { path: "/", element: <HomeLayout></HomeLayout> },
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
  ]);
  return <RouterProvider router={router} />;
};
export default App;
