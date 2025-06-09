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
import "@mantine/carousel/styles.css";
import "@mantine/dates/styles.css";
import { Notifications } from "@mantine/notifications";

import { createContext, useState } from "react";
import { AllFatherContextProps } from "./Context/AllFatherContext";
import { TeacherProfileProps } from "./Lib/types";

import Login from "./Pages/Login";
import Courses from "./Pages/Courses";
import Dashboard from "./Pages/Dashboard";
import Home from "./Pages/Home";
import Overview from "./Pages/Overview";
import PlansNoAuth from "./Pages/PlansNoAuth";
import Signup from "./Pages/Signup";
import SingleCourse from "./Pages/SingleCourse";
import SingleLesson from "./Pages/SingleLesson";

import "./styles/index.scss";
import PurchasePlan from "./Pages/PurchasePlan";
import CourseAssessments from "./Pages/CourseAssessments";
import SingleAssessment from "./Pages/SingleAssessment";
import Error404 from "./Pages/Error404";
import Conversations from "./Pages/Conversations";
const mantineTheme = createMantineTheme({});
const router = createBrowserRouter([
  {
    path: "*",
    element: <Error404 />,
  },
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/plans",
    element: <PlansNoAuth />,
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
        path: "/d/",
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
        path: "/d/assessments/:lessonID",
        element: <CourseAssessments />,
      },
      {
        path: "/d/assessment/:assessmentID",
        element: <SingleAssessment />,
      },
      {
        path: "/d/purchase-plan/:planID",
        element: <PurchasePlan />,
      },
      {
        path: "/d/conversations",
        element: <Conversations />,
      },
    ],
  },
]);

const AllFatherContext = createContext<AllFatherContextProps | null>(null);

export { AllFatherContext };
export default function App() {
  const [profile, setProfile] = useState<TeacherProfileProps | null>(null);
  const logout = () => {
    setProfile(null);
  };

  return (
    <MantineProvider theme={mantineTheme}>
      <AllFatherContext.Provider value={{ profile, setProfile, logout }}>
        <Notifications
          styles={{
            root: {
              zIndex: 9999999999999,
            },
          }}
          position="bottom-right"
        />
        <RouterProvider router={router} />
      </AllFatherContext.Provider>
    </MantineProvider>
  );
}
