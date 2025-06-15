import React, { useContext } from "react";
import { useParams } from "react-router-dom";

import { Text } from "@mantine/core";

import { HMSRoomProvider } from "@100mslive/react-sdk";

import { AppContext } from "../Dashboard";

import "./styles.scss";

const SingleLesson: React.FC = () => {
  const { lessonID } = useParams();
  const context = useContext(AppContext);
  return (
    <div className="single-lesson-container width-100">
      <Text>Lesson Details</Text>
      <div className="meeting"></div>
    </div>
  );
};

export default SingleLesson;
