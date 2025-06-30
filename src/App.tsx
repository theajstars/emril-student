import { createBrowserRouter, RouterProvider } from "react-router-dom";

// MANTINE IMPORTS
import "@mantine/carousel/styles.css";
import {
  createTheme as createMantineTheme,
  MantineColorsTuple,
  MantineProvider,
} from "@mantine/core";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/dropzone/styles.css";
import { Notifications } from "@mantine/notifications";
import "@mantine/notifications/styles.css";

import { createContext, useEffect, useState } from "react";
import { AllFatherContextProps } from "./Context/AllFatherContext";
import { ThemeValueProps } from "./Context/AppContext";
import { TeacherProfileProps } from "./Lib/types";

// i18n imports
import "./Lib/i18n";
import { LanguageProvider } from "./Lib/i18n/LanguageContext";

import Courses from "./Pages/Courses";
import Dashboard from "./Pages/Dashboard";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Overview from "./Pages/Overview";
import PlansNoAuth from "./Pages/PlansNoAuth";
import Signup from "./Pages/Signup";
import SingleCourse from "./Pages/SingleCourse";
import SingleLesson from "./Pages/SingleLesson";

import Conversations from "./Pages/Conversations";
import CourseAssessments from "./Pages/CourseAssessments";
import Error404 from "./Pages/Error404";
import PurchasePlan from "./Pages/PurchasePlan";
import SingleAssessment from "./Pages/SingleAssessment";
import "./styles/index.scss";
import Home2 from "./Pages/Home2";
import Home3 from "./Pages/Home3";
import SingleLessonLiveKit from "./Pages/SingleLessonLiveKit";

// Enhanced AllFatherContext with theme support
export type EnhancedAllFatherContextProps = AllFatherContextProps & {
  theme: ThemeValueProps;
  setTheme: (theme: ThemeValueProps) => void;
  toggleTheme: () => void;
};

// Custom colors for better dark mode support
const customColors: MantineColorsTuple = [
  "#f0f0f0",
  "#e0e0e0",
  "#c1c2c5",
  "#a6a7ab",
  "#909296",
  "#5c5f66",
  "#373a40",
  "#2c2e33",
  "#25262b",
  "#1a1b1e",
];

const mantineTheme = createMantineTheme({
  colors: {
    dark: customColors,
  },
  primaryColor: "violet",
  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
  headings: {
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home3 />,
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
        element: <SingleLessonLiveKit />,
        // element: <SingleLesson />,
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
  {
    path: "*",
    element: <Error404 />,
  },
]);

const AllFatherContext = createContext<EnhancedAllFatherContextProps | null>(
  null
);

export { AllFatherContext };
export default function App() {
  const [profile, setProfile] = useState<TeacherProfileProps | null>(null);
  const [theme, setTheme] = useState<ThemeValueProps>(() => {
    // Get theme from localStorage or default to light
    const savedTheme = localStorage.getItem("app-theme") as ThemeValueProps;
    return savedTheme || "light";
  });

  const logout = () => {
    setProfile(null);
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  // Update localStorage and body data-theme attribute when theme changes
  useEffect(() => {
    localStorage.setItem("app-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Set initial theme on mount
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  return (
    <MantineProvider theme={mantineTheme} defaultColorScheme={theme}>
      <LanguageProvider>
        <AllFatherContext.Provider
          value={{
            profile,
            setProfile,
            logout,
            theme,
            setTheme,
            toggleTheme,
          }}
        >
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
      </LanguageProvider>
    </MantineProvider>
  );
}
