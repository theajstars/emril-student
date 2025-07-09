// @ts-nocheck
import {
  ControlBar,
  GridLayout,
  ParticipantTile,
  RoomAudioRenderer,
  RoomContext,
  useTracks,
} from "@livekit/components-react";
import "@livekit/components-styles";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Container,
  Group,
  Paper,
  ScrollArea,
  Stack,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconRefresh,
  IconSchool,
  IconUsers,
  IconVideo,
  IconMessageCircle,
  IconSend,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { Room, Track } from "livekit-client";
import React, { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import MegaLoader from "../../Components/MegaLoader";
import { Endpoints } from "../../Lib/endpoints";
import { NonPaginatedResponse } from "../../Lib/responses";
import { RoomProps, TeacherProfileProps, MessageProps } from "../../Lib/types";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { AppContext } from "../Dashboard";
import {
  sendLiveChatMessage,
  subscribeToLiveChatMessages,
} from "../../Lib/firebase";
import { generateRandomString } from "../../Lib/methods";
import dayjs from "dayjs";

import "./styles.scss";

const serverUrl = process.env.REACT_APP_LIVEKIT_SERVER_URL as string;

export default function SingleLessonLiveKit() {
  const { lessonID } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const context = useContext(AppContext);

  const {
    isLoading: isLoadingLessonRoom,
    data: lessonRoom,
    response: lessonRoomResponse,
    reloadData: reloadLessonRoom,
  } = usePerformRequest<
    NonPaginatedResponse<{
      room: RoomProps;
      token: string;
      teacher: TeacherProfileProps;
    }>
  >({
    method: Endpoints.GetLessonRoomDetails(lessonID as string).method,
    route: Endpoints.GetLessonRoomDetails(lessonID as string).route,
  });

  const [isLessonLive, setLessonLive] = useState<boolean>(true);
  const [messages, setMessages] = useState<MessageProps[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    if (lessonRoomResponse && lessonRoomResponse.status) {
      if (lessonRoomResponse.status === 404) {
        setLessonLive(false);
      }
    }
  }, [lessonRoomResponse]);

  // Subscribe to live chat messages
  useEffect(() => {
    if (!lessonID) return;

    const unsubscribe = subscribeToLiveChatMessages(lessonID, (msgs) => {
      setMessages(msgs.sort((a, b) => a.createdAt - b.createdAt));
    });

    return () => unsubscribe();
  }, [lessonID]);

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

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !lessonID || !context?.profile?.id) return;

    const message: MessageProps = {
      id: generateRandomString(16),
      message: newMessage.trim(),
      senderID: context.profile.id,
      createdAt: Date.now(),
      isTeacher: false,
      name: context.profile.name || "Student",
    };

    await sendLiveChatMessage(lessonID, message);
    setNewMessage("");
  };

  const formatTime = (timestamp: number) => {
    return dayjs(timestamp).format("h:mm A");
  };

  return (
    <>
      {isLoadingLessonRoom ? (
        // SHOW LESSON LOADER
        <MegaLoader />
      ) : (
        <>
          {isLessonLive && lessonRoom && lessonRoom?.data ? (
            <RoomContext.Provider value={room}>
              <div
                data-lk-theme="default"
                style={{ height: "100vh", position: "relative" }}
              >
                {/* Your custom component with basic video conferencing functionality. */}
                <MyVideoConference {...lessonRoom?.data} />
                {/* The RoomAudioRenderer takes care of room-wide audio for you. */}
                <RoomAudioRenderer />
                {/* Controls for the user to start/stop audio, video, and screen share tracks */}
                <ControlBar />

                {/* Live Chat Button */}
                <ActionIcon
                  size="lg"
                  radius="xl"
                  variant="gradient"
                  gradient={{ from: "violet", to: "blue", deg: 90 }}
                  onClick={() => setIsChatOpen(!isChatOpen)}
                  className="live-chat-button"
                  style={{
                    position: "fixed",
                    bottom: 30,
                    right: 30,
                    zIndex: 1000,
                    boxShadow: "0 8px 25px rgba(139, 92, 246, 0.3)",
                  }}
                >
                  <IconMessageCircle size={20} />
                </ActionIcon>

                {/* Live Chat Panel */}
                {isChatOpen && (
                  <Paper
                    className="live-chat-panel"
                    style={{
                      position: "fixed",
                      bottom: 100,
                      right: 30,
                      width: 350,
                      height: 500,
                      zIndex: 999,
                      display: "flex",
                      flexDirection: "column",
                      background: "rgba(26, 26, 46, 0.95)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(139, 92, 246, 0.2)",
                    }}
                    radius="lg"
                  >
                    {/* Chat Header */}
                    <Group
                      p="md"
                      className="chat-header"
                      style={{
                        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                      }}
                    >
                      <IconMessageCircle size={20} color="#a78bfa" />
                      <Text fw={600} c="white">
                        Live Chat
                      </Text>
                      <ActionIcon
                        variant="subtle"
                        size="sm"
                        onClick={() => setIsChatOpen(false)}
                        style={{ marginLeft: "auto", color: "#a78bfa" }}
                      >
                        <IconArrowLeft size={16} />
                      </ActionIcon>
                    </Group>

                    {/* Messages Area */}
                    <ScrollArea flex={1} p="md" className="messages-area">
                      <Stack gap="md">
                        {messages.length === 0 ? (
                          <Text c="dimmed" ta="center" size="sm">
                            No messages yet. Start the conversation!
                          </Text>
                        ) : (
                          messages.map((msg) => (
                            <Group
                              key={msg.id}
                              align="flex-end"
                              justify={
                                msg.senderID === context?.profile?.id
                                  ? "flex-end"
                                  : "flex-start"
                              }
                            >
                              <Stack
                                gap={4}
                                align={
                                  msg.senderID === context?.profile?.id
                                    ? "flex-end"
                                    : "flex-start"
                                }
                              >
                                {/* Sender Name */}
                                <Text
                                  size="xs"
                                  c="dimmed"
                                  style={{ marginBottom: 2 }}
                                >
                                  {msg.name ||
                                    (msg.isTeacher ? "Teacher" : "Student")}
                                </Text>

                                {/* Message Bubble */}
                                <Paper
                                  radius="md"
                                  p="sm"
                                  className={`message-bubble ${
                                    msg.senderID === context?.profile?.id
                                      ? "own-message"
                                      : "other-message"
                                  }`}
                                  style={{
                                    maxWidth: 250,
                                  }}
                                >
                                  <Text
                                    size="sm"
                                    c={
                                      msg.senderID === context?.profile?.id
                                        ? "white"
                                        : "gray.3"
                                    }
                                  >
                                    {msg.message}
                                  </Text>
                                  <Text
                                    size="xs"
                                    c={
                                      msg.senderID === context?.profile?.id
                                        ? "rgba(255,255,255,0.7)"
                                        : "gray.5"
                                    }
                                    mt={4}
                                  >
                                    {formatTime(msg.createdAt)}
                                  </Text>
                                </Paper>
                              </Stack>
                            </Group>
                          ))
                        )}
                      </Stack>
                    </ScrollArea>

                    {/* Message Input */}
                    <Group
                      p="md"
                      gap="sm"
                      className="message-input-area"
                      style={{
                        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                      }}
                    >
                      <Textarea
                        placeholder="Type your message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        autosize
                        minRows={1}
                        maxRows={3}
                        radius="md"
                        flex={1}
                        styles={{
                          input: {
                            background: "rgba(255, 255, 255, 0.1)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            color: "white",
                            "&::placeholder": {
                              color: "rgba(255, 255, 255, 0.5)",
                            },
                          },
                        }}
                      />
                      <ActionIcon
                        size="lg"
                        radius="md"
                        variant="gradient"
                        gradient={{ from: "violet", to: "blue", deg: 90 }}
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                      >
                        <IconSend size={16} />
                      </ActionIcon>
                    </Group>
                  </Paper>
                )}
              </div>
            </RoomContext.Provider>
          ) : (
            // BEAUTIFUL LESSON NOT LIVE UI
            <div
              style={{
                minHeight: "100vh",
                background:
                  "linear-gradient(135deg, #0f0f23 0%, #1e1b4b 50%, #312e81 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "2rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Animated background elements */}
              <div
                style={{
                  position: "absolute",
                  top: "10%",
                  left: "10%",
                  width: "200px",
                  height: "200px",
                  background:
                    "radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)",
                  borderRadius: "50%",
                  animation: "float 6s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "20%",
                  right: "15%",
                  width: "150px",
                  height: "150px",
                  background:
                    "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
                  borderRadius: "50%",
                  animation: "float 8s ease-in-out infinite reverse",
                }}
              />

              <Container size="sm">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <Card
                    radius="xl"
                    padding="xl"
                    style={{
                      background: "rgba(26, 26, 46, 0.8)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(139, 92, 246, 0.2)",
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                    }}
                  >
                    <Stack align="center">
                      {/* Header with back button */}
                      <Group w="100%">
                        <ActionIcon
                          size="lg"
                          variant="subtle"
                          onClick={handleGoBack}
                          style={{
                            color: "#a78bfa",
                            background: "rgba(139, 92, 246, 0.1)",
                            border: "1px solid rgba(139, 92, 246, 0.2)",
                          }}
                        >
                          <IconArrowLeft size={20} />
                        </ActionIcon>
                        <Badge
                          size="lg"
                          variant="gradient"
                          gradient={{ from: "violet", to: "blue", deg: 90 }}
                          radius="xl"
                          px={16}
                          py={8}
                        >
                          {t("lessons.waiting")}
                        </Badge>
                      </Group>

                      {/* Main icon */}
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        style={{
                          width: "120px",
                          height: "120px",
                          background:
                            "linear-gradient(135deg, #a78bfa 0%, #6366f1 100%)",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 20px 40px rgba(139, 92, 246, 0.3)",
                        }}
                      >
                        <IconVideo size={48} color="white" />
                      </motion.div>

                      {/* Title */}
                      <Title
                        order={1}
                        size="2.5rem"
                        ta="center"
                        style={{
                          background:
                            "linear-gradient(135deg, #a78bfa 0%, #6366f1 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                          fontWeight: 900,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {t("lessons.notStarted.title")}
                      </Title>

                      {/* Description */}
                      <Text size="lg" ta="center" c="gray.3" maw={500} lh={1.6}>
                        {t("lessons.notStarted.description")}
                      </Text>

                      {/* Info cards */}
                      <Group w="100%">
                        <Card
                          radius="md"
                          padding="md"
                          style={{
                            background: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            flex: 1,
                          }}
                        >
                          <Stack align="center">
                            <IconUsers size={24} color="#a78bfa" />
                            <Text size="sm" c="gray.4" ta="center">
                              {t("lessons.students")}
                            </Text>
                            <Text size="lg" fw={700} c="white">
                              12
                            </Text>
                          </Stack>
                        </Card>
                        <Card
                          radius="md"
                          padding="md"
                          style={{
                            background: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            flex: 1,
                          }}
                        >
                          <Stack align="center">
                            <IconSchool size={24} color="#a78bfa" />
                            <Text size="sm" c="gray.4" ta="center">
                              {t("lessons.instructor")}
                            </Text>
                            <Text size="lg" fw={700} c="white">
                              Dr. Sarah
                            </Text>
                          </Stack>
                        </Card>
                      </Group>

                      {/* Action buttons */}
                      <Group w="100%">
                        <Button
                          variant="gradient"
                          gradient={{ from: "violet", to: "blue", deg: 90 }}
                          size="lg"
                          radius="xl"
                          leftSection={<IconRefresh size={20} />}
                          onClick={reloadLessonRoom}
                          fullWidth
                          style={{
                            fontWeight: 700,
                            boxShadow: "0 8px 25px rgba(139, 92, 246, 0.3)",
                          }}
                        >
                          {t("lessons.refresh")}
                        </Button>
                      </Group>
                    </Stack>
                  </Card>
                </motion.div>
              </Container>
            </div>
          )}
        </>
      )}
    </>
  );
}

const MyVideoConference: React.FC<{
  room: RoomProps;
  token: string;
  teacher: TeacherProfileProps;
}> = (data) => {
  const context = useContext(AppContext);
  // `useTracks` returns all camera and screen share tracks. If a user
  // joins without a published camera track, a placeholder track is returned.
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false }
  );
  const teacherScreenShare = tracks.find(
    (t) =>
      t.publication &&
      t.publication.source === Track.Source.ScreenShare &&
      t.participant.identity === data.teacher.name
  );
  const teacherCamera = tracks.find(
    (t) =>
      t.publication &&
      t.publication.source === Track.Source.Camera &&
      t.participant.identity === data.teacher.name
  );
  return (
    <>
      {teacherScreenShare && (
        <>
          <div className="screen-sharer-placeholder"></div>
          <div className="screen-sharer">
            <div className="screen-sharer-inside">
              <ParticipantTile
                style={{ width: "100%", height: "100%" }}
                trackRef={teacherScreenShare}
              />
            </div>
          </div>
          {teacherCamera && (
            <div className="camera-inside">
              <ParticipantTile
                style={{ width: "100%", height: "100%" }}
                trackRef={teacherCamera}
              />
            </div>
          )}
        </>
      )}
      <GridLayout
        tracks={tracks.filter(
          (t) => t.publication?.source !== Track.Source.ScreenShare
        )}
        // tracks={tracks}
      >
        {/* @ts-ignore */}
        <ParticipantTile style={{ width: "300px", height: "300px" }} />
      </GridLayout>
    </>
  );
};

// Add CSS for floating animation
const style = document.createElement("style");
style.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(180deg); }
  }
`;
document.head.appendChild(style);
