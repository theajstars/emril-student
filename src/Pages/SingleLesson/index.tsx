import React, { useContext, useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  Text,
  Container,
  Paper,
  Group,
  Button,
  Loader,
  Center,
  TextInput,
  ScrollArea,
  Box,
  ActionIcon,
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
  selectIsLocalScreenShared,
  selectMessagesMap,
  HMSPeer,
  HMSMessage,
} from "@100mslive/react-sdk";
import {
  IconMicrophone,
  IconMicrophoneOff,
  IconVideo,
  IconVideoOff,
  IconScreenShare,
  IconScreenShareOff,
  IconMessage,
  IconX,
  IconSend,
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
  const isScreenShared = useHMSStore(selectIsLocalScreenShared);
  const messagesMap = useHMSStore(selectMessagesMap);
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = Object.values(messagesMap || {}).flat();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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

  const toggleScreenShare = async () => {
    try {
      if (isScreenShared) {
        await hmsActions.setScreenShareEnabled(false);
      } else {
        await hmsActions.setScreenShareEnabled(true);
      }
    } catch (error) {
      console.error("Failed to toggle screen share:", error);
    }
  };

  const leaveRoom = async () => {
    await hmsActions.leave();
  };

  const sendMessage = async () => {
    if (message.trim()) {
      try {
        await hmsActions.sendBroadcastMessage(message);
        setMessage("");
      } catch (error) {
        console.error("Failed to send message:", error);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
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
      <div className="meeting-content">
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
            <Button
              variant={isScreenShared ? "filled" : "outline"}
              color={isScreenShared ? "blue" : "gray"}
              onClick={toggleScreenShare}
              leftSection={
                isScreenShared ? (
                  <IconScreenShareOff size={16} />
                ) : (
                  <IconScreenShare size={16} />
                )
              }
            >
              {isScreenShared ? "Stop Sharing" : "Share Screen"}
            </Button>
            <Button
              variant={showChat ? "filled" : "outline"}
              color={showChat ? "blue" : "gray"}
              onClick={() => setShowChat(!showChat)}
              leftSection={<IconMessage size={16} />}
            >
              Chat
            </Button>
            <Button color="red" onClick={leaveRoom}>
              Leave
            </Button>
          </Group>
        </div>
      </div>

      {showChat && (
        <div className="chat-sidebar">
          <div className="chat-header">
            <Text fw={500}>Chat</Text>
            <ActionIcon
              variant="subtle"
              color="gray"
              onClick={() => setShowChat(false)}
            >
              <IconX size={16} />
            </ActionIcon>
          </div>
          <ScrollArea h="calc(100vh - 250px)" type="auto">
            <Box p="md">
              {messages.map((msg: HMSMessage, index: number) => (
                <Box
                  key={index}
                  mb="sm"
                  p="xs"
                  style={{
                    backgroundColor:
                      msg.sender === localPeer?.id ? "#228be6" : "#f1f3f5",
                    color: msg.sender === localPeer?.id ? "white" : "black",
                    borderRadius: "8px",
                    maxWidth: "80%",
                    marginLeft: msg.sender === localPeer?.id ? "auto" : "0",
                  }}
                >
                  <Text
                    size="xs"
                    c={msg.sender === localPeer?.id ? "white" : "dimmed"}
                  >
                    {msg.sender === localPeer?.id
                      ? "You"
                      : peers.find((p: HMSPeer) => p.id === msg.sender)?.name ||
                        "Unknown"}
                  </Text>
                  <Text size="sm">{msg.message}</Text>
                </Box>
              ))}
              <div ref={messagesEndRef} />
            </Box>
          </ScrollArea>
          <div className="chat-input">
            <TextInput
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              rightSection={
                <ActionIcon
                  variant="subtle"
                  color="blue"
                  onClick={sendMessage}
                  disabled={!message.trim()}
                >
                  <IconSend size={16} />
                </ActionIcon>
              }
            />
          </div>
        </div>
      )}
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
