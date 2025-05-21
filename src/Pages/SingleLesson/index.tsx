import { JitsiMeeting } from "@jitsi/react-sdk";
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../Dashboard";

import "./styles.scss";
import { Text } from "@mantine/core";
const SingleLesson: React.FC = () => {
  const { lessonID } = useParams();
  const context = useContext(AppContext);
  return (
    <div className="single-lesson-container width-100">
      <Text>Lesson Details</Text>
      <div className="meeting">
        <JitsiMeeting
          domain="meet.jit.si"
          lang="en"
          roomName="asfasm9erp283jdma9ejrm89jemn8as9er8"
          configOverwrite={{
            startWithAudioMuted: true,
            disableModeratorIndicator: true,
            startScreenSharing: true,
            enableEmailInStats: false,
          }}
          interfaceConfigOverwrite={{
            DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
          }}
          userInfo={{
            displayName: context?.profile?.name ?? "YOUR_USERNAME",
            email: context?.profile?.email ?? "atajiboyeo@gmail.com",
          }}
          onApiReady={(externalApi) => {
            // here you can attach custom event listeners to the Jitsi Meet External API
            // you can also store it locally to execute commands
          }}
          getIFrameRef={(iframeRef) => {
            iframeRef.style.height = "400px";
          }}
        />
      </div>
    </div>
  );
};

export default SingleLesson;
