import React, { createContext, useEffect } from "react";

import { Route, Routes, useNavigate } from "react-router-dom";

import Navbar from "../../Components/Navbar";
import Courses from "../Courses";
import Overview from "../Overview";
import Plans from "../Plans";
import SingleCourse from "../SingleCourse";
import SingleLesson from "../SingleLesson";

import { AppContextProps } from "../../Context/AppContext";
import { Endpoints } from "../../Lib/endpoints";
import { NonPaginatedResponse } from "../../Lib/responses";
import { TeacherProfileProps } from "../../Lib/types";
import { usePerformRequest } from "../../Lib/usePerformRequest";

import "./styles.scss";
import TopNav from "../../Components/TopNav";

export const AppContext = createContext<AppContextProps | undefined>(undefined);

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
    data: studentProfile,
    response: studentProfileResponse,
    reloadData: reloadStudentProfile,
    isLoading: isLoadingProfile,
  } = usePerformRequest<NonPaginatedResponse<TeacherProfileProps>>({
    method: Endpoints.GetStudentProfile().method,
    route: Endpoints.GetStudentProfile().route,
  });

  useEffect(() => {
    if (studentProfileResponse && studentProfileResponse.status) {
      if (studentProfileResponse.status !== 200) {
        navigate("/login");
      }
    }
  }, [isLoadingProfile, studentProfileResponse]);

  const LogoutAdmin = async () => {
    localStorage.removeItem("t");
    navigate("/login");
  };
  return (
    <AppContext.Provider
      value={{
        logout: LogoutAdmin,
        profile: studentProfile?.data,
        isLoadingProfile,
        reloadProfile: reloadStudentProfile,
      }}
    >
      <div className="dashboard-container">
        {/* <Navbar /> */}
        <TopNav />
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:courseID" element={<SingleCourse />} />
          <Route path="/lesson/:lessonID" element={<SingleLesson />} />
          <Route path="/plans" element={<Plans />} />
        </Routes>
      </div>
    </AppContext.Provider>
  );
};
export default Dashboard;
