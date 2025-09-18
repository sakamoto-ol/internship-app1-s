import './App.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Register from "./pages/Register";
import Complete from "./pages/Complete";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home/>,
    },
    {
      path: "/detail",
      element: <Detail/>,
    },
    {
      path: "/register",
      element: <Register/>,
    },
    {
      path: "/complete",
      element: <Complete/>,
    },
  ]);

  return (
    <RouterProvider router={router} />
  );
}

export default App
