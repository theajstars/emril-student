import { EndpointReponseProps } from "../types";
const baseURL = "http://localhost:8080";
export const Endpoints = {
  GetTeacherLogin: (): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/auth/login`,
      method: "POST",
    };
  },
  GetStudentSignup: (): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/auth/signup`,
      method: "POST",
    };
  },
  GetTeacherProfile: (): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/auth/profile`,
      method: "GET",
    };
  },

  GetPlans: (page: number, limit: number): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/plans/filter?page=${page}&limit=${limit}`,
      method: "POST",
    };
  },
  GetCreatePlan: (): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/plan/create`,
      method: "POST",
    };
  },

  GetSinglePlanDetails: (planID: string): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/plan/${planID}`,
      method: "GET",
    };
  },

  GetCourses: (page: number, limit: number): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/courses/get?page=${page}&limit=${limit}`,
      method: "POST",
    };
  },

  GetSingleCourseDetails: (courseID: string): EndpointReponseProps => {
    return {
      route: `${baseURL}/student/course/${courseID}`,
      method: "GET",
    };
  },

  GetUploadFile: (): EndpointReponseProps => {
    return {
      route: `${baseURL}/file/upload`,
      method: "POST",
    };
  },
};
