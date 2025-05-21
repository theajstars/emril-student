import React, { createContext, useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import { AppContextProps } from "../../Context/AppContext";
import { Endpoints } from "../../Lib/endpoints";
import { NonPaginatedResponse } from "../../Lib/responses";

import { usePerformRequest } from "../../Lib/usePerformRequest";

import Navbar from "../../Components/Navbar";
import { AdminProfileProps, TeacherProfileProps } from "../../Lib/types";
import Courses from "../Courses";
import Overview from "../Overview";
import SingleCourse from "../SingleCourse";
import SingleLesson from "../SingleLesson";
import "./styles.scss";

export const AppContext = createContext<AppContextProps | undefined>(undefined);

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
    data: adminProfile,
    response: adminProfileResponse,
    reloadData: reloadAdminProfile,
    isLoading: isLoadingProfile,
  } = usePerformRequest<NonPaginatedResponse<TeacherProfileProps>>({
    method: Endpoints.GetTeacherProfile().method,
    route: Endpoints.GetTeacherProfile().route,
  });

  useEffect(() => {
    if (adminProfileResponse && adminProfileResponse.status) {
      if (adminProfileResponse.status !== 200) {
        navigate("/login");
      }
    }
  }, [isLoadingProfile, adminProfileResponse]);

  const LogoutAdmin = async () => {
    localStorage.removeItem("t");
    navigate("/login");
  };
  return (
    <AppContext.Provider
      value={{
        logout: LogoutAdmin,
        profile: adminProfile?.data,
        isLoadingProfile,
        reloadProfile: reloadAdminProfile,
      }}
    >
      <div className="dashboard-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:courseID" element={<SingleCourse />} />
          <Route path="/lesson/:lessonID" element={<SingleLesson />} />
        </Routes>
      </div>
    </AppContext.Provider>
  );
};
export default Dashboard;
