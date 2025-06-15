import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Text,
  Container,
  Paper,
  Group,
  Button,
  Loader,
  Center,
} from "@mantine/core";
import {
  HMSRoomProvider,
  useHMSStore,
  selectIsConnectedToRoom,
  useHMSActions,
  selectPeers,
  selectLocalPeer,
  selectIsLocalAudioEnabled,
  selectIsLocalVideoEnabled,
} from "@100mslive/react-sdk";
import {
  IconMicrophone,
  IconMicrophoneOff,
  IconVideo,
  IconVideoOff,
} from "@tabler/icons-react";
import { AppContext } from "../Dashboard";
import "./styles.scss";

const MeetingRoom: React.FC<{ token: string; userName: string }> = ({
  token,
  userName,
}) => {
  const isConnected = useHMSStore(selectIsConnectedToRoom);
  const hmsActions = useHMSActions();
  const peers = useHMSStore(selectPeers);
  const localPeer = useHMSStore(selectLocalPeer);
  const isAudioEnabled = useHMSStore(selectIsLocalAudioEnabled);
  const isVideoEnabled = useHMSStore(selectIsLocalVideoEnabled);

  useEffect(() => {
    const joinRoom = async () => {
      try {
        await hmsActions.join({
          userName,
          authToken: token,
          captureNetworkQualityInPreview: true,
          rememberDeviceSelection: true,
          initEndpoint: "https://prod-init.100ms.live",
        });
      } catch (error) {
        console.error("Failed to join room:", error);
      }
    };

    joinRoom();
  }, [token, userName]);

  const toggleAudio = async () => {
    await hmsActions.setLocalAudioEnabled(!isAudioEnabled);
  };

  const toggleVideo = async () => {
    await hmsActions.setLocalVideoEnabled(!isVideoEnabled);
  };

  const leaveRoom = async () => {
    await hmsActions.leave();
  };

  if (!isConnected) {
    return (
      <Center h={400}>
        <Loader size="lg" />
      </Center>
    );
  }

  return (
    <div className="meeting-container">
      <div className="video-grid">
        {/* Local video */}
        <div className="video-tile">
          <video
            ref={(node) => {
              if (node) {
                hmsActions.attachVideo(localPeer?.id || "", node);
              }
            }}
            autoPlay
            muted
            playsInline
          />
          <div className="peer-info">
            <Text size="sm" c="white">
              {localPeer?.name} (You)
            </Text>
          </div>
        </div>

        {/* Remote videos */}
        {peers
          .filter((peer) => peer.id !== localPeer?.id)
          .map((peer) => (
            <div key={peer.id} className="video-tile">
              <video
                ref={(node) => {
                  if (node) {
                    hmsActions.attachVideo(peer.id, node);
                  }
                }}
                autoPlay
                muted
                playsInline
              />
              <div className="peer-info">
                <Text size="sm" c="white">
                  {peer.name}
                </Text>
              </div>
            </div>
          ))}
      </div>
      <div className="controls">
        <Group justify="center" gap="md">
          <Button
            variant={isAudioEnabled ? "filled" : "outline"}
            color={isAudioEnabled ? "blue" : "gray"}
            onClick={toggleAudio}
            leftSection={
              isAudioEnabled ? (
                <IconMicrophone size={16} />
              ) : (
                <IconMicrophoneOff size={16} />
              )
            }
          >
            {isAudioEnabled ? "Mute" : "Unmute"}
          </Button>
          <Button
            variant={isVideoEnabled ? "filled" : "outline"}
            color={isVideoEnabled ? "blue" : "gray"}
            onClick={toggleVideo}
            leftSection={
              isVideoEnabled ? (
                <IconVideo size={16} />
              ) : (
                <IconVideoOff size={16} />
              )
            }
          >
            {isVideoEnabled ? "Stop Video" : "Start Video"}
          </Button>
          <Button color="red" onClick={leaveRoom}>
            Leave
          </Button>
        </Group>
      </div>
    </div>
  );
};

const SingleLesson: React.FC = () => {
  const { lessonID } = useParams();
  const context = useContext(AppContext);
  const [token, setToken] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initMeeting = async () => {
      try {
        // Using the provided token and room ID
        const userToken =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3Nfa2V5IjoiNjg0ZDllMmMxNDVjYjRlODQ0OWFmYzNkIiwidHlwZSI6ImFwcCIsInZlcnNpb24iOjIsImlhdCI6MTc0OTk2NjE4MiwibmJmIjoxNzQ5OTY2MTgyLCJleHAiOjE3NTAwNTI1ODIsInJvb21faWQiOiI2ODRlNTlkODczZmMzODRjNTNlMDZlZTkiLCJyb2xlIjoidGVhY2hlciIsInVzZXJfaWQiOiI2N3NKcjQ3RlhOeW9nQjlMQlVwc3BMVDdOdE9ocnRLNyIsImp0aSI6ImM1MDZmNTcyLWFhYzYtNGQzMy1iOWE0LWE2MzdiZWQyZTlhMSJ9.mTlIJQBseOyp_sv9bX-YzF3EUa3WfzgWqqWwfzdsIXY";
        setToken(userToken);
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to initialize meeting:", error);
        setIsLoading(false);
      }
    };

    initMeeting();
  }, [lessonID]);

  if (isLoading) {
    return (
      <Center h={400}>
        <Loader size="lg" />
      </Center>
    );
  }

  return (
    <Container size="xl" className="single-lesson-container">
      <Paper p="md" radius="md" withBorder>
        <Text fw={600} fz={24} mb={16}>
          Live Lesson
        </Text>
        <HMSRoomProvider>
          <MeetingRoom
            token={token}
            userName={context?.profile?.name || "Student"}
          />
        </HMSRoomProvider>
      </Paper>
    </Container>
  );
};

export default SingleLesson;
