// @ts-nocheck
import {
  ControlBar,
  GridLayout,
  ParticipantTile,
  RoomAudioRenderer,
  useTracks,
  RoomContext,
} from "@livekit/components-react";
import { Room, Track } from "livekit-client";
import "@livekit/components-styles";
import { useEffect, useState } from "react";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { RoomProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";
import { useParams } from "react-router-dom";
import { DefaultErrorNotification } from "../../Lib/methods";
import MegaLoader from "../../Components/MegaLoader";

const serverUrl = process.env.REACT_APP_LIVEKIT_SERVER_URL as string;

export default function SingleLessonLiveKit() {
  const { lessonID } = useParams();
  const {
    isLoading: isLoadingLessonRoom,
    data: lessonRoom,
    response: lessonRoomResponse,
    reloadData: reloadLessonRomo,
  } = usePerformRequest<
    NonPaginatedResponse<{ room: RoomProps; token: string }>
  >({
    method: Endpoints.GetLessonRoomDetails(lessonID as string).method,
    route: Endpoints.GetLessonRoomDetails(lessonID as string).route,
  });

  const [isLessonLive, setLessonLive] = useState<boolean>(true);
  useEffect(() => {
    if (lessonRoomResponse && lessonRoomResponse.status) {
      if (lessonRoomResponse.status === 404) {
        DefaultErrorNotification("This Lesson is not live");
        setLessonLive(false);
      }
    }
  }, [lessonRoomResponse]);
  const [room] = useState(
    () =>
      new Room({
        // Optimize video quality for each participant's screen
        adaptiveStream: true,
        // Enable automatic audio/video quality optimization
        dynacast: true,
      })
  );

  // Connect to room
  useEffect(() => {
    if (lessonRoom && lessonRoom?.data) {
      console.log("Ballsacks");
      console.log("lessonRoom", lessonRoom.data.token);
      let mounted = true;

      const connect = async () => {
        if (mounted) {
          await room.connect(serverUrl, lessonRoom?.data?.token as string);
        }
      };
      connect();

      //   return () => {
      //     mounted = false;
      //     //   room.disconnect();
      //   };
    }
  }, [lessonRoom, isLoadingLessonRoom]);

  return (
    <>
      {isLoadingLessonRoom ? (
        // SHOW LESSON LOADER
        <MegaLoader />
      ) : (
        <>
          {isLessonLive ? (
            <RoomContext.Provider value={room}>
              <div data-lk-theme="default" style={{ height: "100vh" }}>
                {/* Your custom component with basic video conferencing functionality. */}
                <MyVideoConference />
                {/* The RoomAudioRenderer takes care of room-wide audio for you. */}
                <RoomAudioRenderer />
                {/* Controls for the user to start/stop audio, video, and screen share tracks */}
                <ControlBar />
              </div>
            </RoomContext.Provider>
          ) : (
            // SHOW LESSON NOT LIVE
            <></>
          )}
        </>
      )}
    </>
  );
}

function MyVideoConference() {
  // `useTracks` returns all camera and screen share tracks. If a user
  // joins without a published camera track, a placeholder track is returned.
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false }
  );
  return (
    <GridLayout
      tracks={tracks}
      style={{ height: "calc(100vh - var(--lk-control-bar-height))" }}
    >
      {/* The GridLayout accepts zero or one child. The child is used
        as a template to render all passed in tracks. */}
      <ParticipantTile />
    </GridLayout>
  );
}
