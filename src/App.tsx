import { createBrowserRouter, RouterProvider } from "react-router-dom";

// MANTINE IMPORTS
import "@mantine/carousel/styles.css";
import {
  createTheme as createMantineTheme,
  MantineProvider,
} from "@mantine/core";
import "@mantine/core/styles.css";
import "@mantine/dropzone/styles.css";
import "@mantine/notifications/styles.css";

import { Notifications } from "@mantine/notifications";

import Login from "./Pages/Login";

import Courses from "./Pages/Courses";
import Dashboard from "./Pages/Dashboard";
import Overview from "./Pages/Overview";
import SingleCourse from "./Pages/SingleCourse";
import "./styles/index.scss";
import Signup from "./Pages/Signup";
import SingleLesson from "./Pages/SingleLesson";
import Plans from "./Pages/Plans";
import TopNav from "./Components/TopNav";
import Home from "./Pages/Home";
const mantineTheme = createMantineTheme({});
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/sign-up",
    element: <Signup />,
  },
  {
    path: "/d",
    element: <Dashboard />,
    children: [
      {
        path: "/d/overview",
        element: <Overview />,
      },

      {
        path: "/d/courses",
        element: <Courses />,
      },
      {
        path: "/d/course/:courseID",
        element: <SingleCourse />,
      },
      {
        path: "/d/lesson/:lessonID",
        element: <SingleLesson />,
      },
      {
        path: "/d/plans",
        element: <Plans />,
      },
    ],
  },
]);

export default function App() {
  return (
    <MantineProvider theme={mantineTheme}>
      <Notifications
        styles={{
          root: {
            zIndex: 9999999999999,
          },
        }}
        position="bottom-right"
      />
      <RouterProvider router={router} />
    </MantineProvider>
  );
}
