import {
  ActionIcon,
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Grid,
  Group,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Tabs,
  Text,
  TextInput,
  Tooltip,
} from "@mantine/core";
import {
  IconAlertCircle,
  IconChevronLeft,
  IconChevronRight,
  IconCrown,
  IconMaximize,
  IconMessageCircle,
  IconMicrophone,
  IconMicrophoneOff,
  IconMinimize,
  IconScreenShare,
  IconScreenShareOff,
  IconSend,
  IconSettings,
  IconTrash,
  IconUser,
  IconUsers,
  IconVideo,
  IconVideoOff,
} from "@tabler/icons-react";
import {
  MeetingProvider,
  useMeeting,
  useParticipant,
  usePubSub,
} from "@videosdk.live/react-sdk";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import styles from "./SingleLesson.module.scss";

// VideoSDK Configuration
const VIDEO_SDK_CONFIG = {
  apiKey: "8976454a-2c29-4e4e-b027-7fe2795e0887",
  token:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcGlrZXkiOiI4OTc2NDU0YS0yYzI5LTRlNGUtYjAyNy03ZmUyNzk1ZTA4ODciLCJwZXJtaXNzaW9ucyI6WyJhbGxvd19qb2luIl0sInZlcnNpb24iOjIsInJvb21JZCI6ImJhbGxzYWNrcy1pc3RmIiwicGFydGljaXBhbnRJZCI6Imx4dmRwbHd0IiwiaWF0IjoxNzUxMTY4MjAyLCJleHAiOjE3NTExNzU0MDJ9.aiIPAuzbou_EOcbJxyMkf0q3UBSnBGisbPFaympYy7I",
};

interface Message {
  id: string;
  sender: string;
  message: string;
  timestamp: Date;
  isTeacher: boolean;
}

interface Participant {
  id: string;
  name: string;
  isTeacher: boolean;
  isSpeaking: boolean;
  isVideoOn: boolean;
  isAudioOn: boolean;
  avatar?: string;
}

// Video Participant Component with VideoSDK
const VideoParticipant: React.FC<{
  participantId: string;
  isTeacher?: boolean;
}> = ({ participantId, isTeacher = false }) => {
  const { webcamStream, micStream, webcamOn, micOn, displayName } =
    useParticipant(participantId);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { localParticipant } = useMeeting();
  const isLocal = localParticipant?.id === participantId;

  useEffect(() => {
    if (videoRef.current && webcamStream) {
      try {
        console.log("Setting video stream for participant:", participantId);
        console.log("Stream type:", typeof webcamStream);
        console.log("Stream object:", webcamStream);

        // VideoSDK streams have a 'track' property that contains the actual MediaStreamTrack
        if (
          webcamStream &&
          typeof webcamStream === "object" &&
          (webcamStream as any).track
        ) {
          const track = (webcamStream as any).track;
          console.log("Found track:", track);

          // Create a new MediaStream from the track
          if (track && track.kind === "video") {
            const mediaStream = new MediaStream([track]);
            videoRef.current.srcObject = mediaStream;

            console.log(
              "Created MediaStream with track:",
              mediaStream.getTracks()
            );

            // Ensure video plays
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
              playPromise.catch((error) => {
                console.error("Error playing video:", error);
              });
            }
          }
        } else {
          console.warn("No video track found in stream");
        }

        // Add event listeners for debugging
        videoRef.current.onloadedmetadata = () => {
          console.log("Video metadata loaded for participant:", participantId);
          console.log(
            "Video dimensions:",
            videoRef.current?.videoWidth,
            "x",
            videoRef.current?.videoHeight
          );
        };

        videoRef.current.oncanplay = () => {
          console.log("Video can play for participant:", participantId);
        };

        videoRef.current.onerror = (e) => {
          console.error("Video error for participant:", participantId, e);
        };

        videoRef.current.onloadeddata = () => {
          console.log("Video data loaded for participant:", participantId);
        };
      } catch (error) {
        console.error("Error setting video stream:", error);
      }
    } else if (videoRef.current && !webcamStream) {
      // Clear the video element when no stream
      videoRef.current.srcObject = null;
      console.log("No webcam stream for participant:", participantId);
    }
  }, [webcamStream, participantId]);

  // Debug logging
  useEffect(() => {
    console.log(`Participant ${participantId}:`, {
      webcamOn,
      micOn,
      displayName,
      hasStream: !!webcamStream,
      isLocal,
      streamType: typeof webcamStream,
      streamKeys: webcamStream ? Object.keys(webcamStream as any) : [],
    });
  }, [participantId, webcamOn, micOn, displayName, webcamStream, isLocal]);

  return (
    <div className={styles.studentVideoWrapper}>
      {webcamOn ? (
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <video
            ref={videoRef}
            className={styles.studentVideo}
            autoPlay
            muted={isLocal}
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              backgroundColor: "#000",
              border: "2px solid red", // Add border to see if video element is rendering
            }}
          />
          {/* Fallback text to show if video element is rendering */}
          <div
            style={{
              position: "absolute",
              top: "10px",
              left: "10px",
              background: "rgba(0,0,0,0.7)",
              color: "white",
              padding: "4px 8px",
              fontSize: "12px",
              borderRadius: "4px",
            }}
          >
            Video Element Active
          </div>
        </div>
      ) : (
        <div className={styles.studentPlaceholder}>
          <IconUser size={32} />
          <Text size="sm" c="dimmed" mt={8}>
            {displayName || "Participant"}
          </Text>
          <Text size="xs" c="dimmed">
            Camera off
          </Text>
        </div>
      )}

      {/* Status Indicators */}
      <div className={styles.studentStatus}>
        {!micOn && (
          <ActionIcon size="xs" radius="xl" className={styles.statusIcon}>
            <IconMicrophoneOff size={12} />
          </ActionIcon>
        )}
      </div>

      {/* Name */}
      <div className={styles.studentName}>
        <Text size="xs" fw={500} c="white" truncate>
          {displayName || "Participant"} {isLocal && "(You)"}
        </Text>
      </div>
    </div>
  );
};

// Main Lesson Component with VideoSDK
const SingleLessonContent: React.FC<{ roomID: string }> = ({ roomID }) => {
  const [activeTab, setActiveTab] = useState<string>("participants");
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);
  const [meetingError, setMeetingError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // VideoSDK Hooks
  const {
    participants,
    join,
    leave,
    meetingId,
    localParticipant,
    toggleMic,
    toggleWebcam,
    toggleScreenShare,
  } = useMeeting({
    onMeetingJoined: () => {
      console.log("Meeting joined successfully");
      setIsJoined(true);
      setIsConnecting(false);
    },
    onMeetingLeft: () => {
      console.log("Meeting left");
      setIsJoined(false);
    },
    onError: (error) => {
      console.error("Meeting error:", error);
      setMeetingError(error.message);
      setIsConnecting(false);
    },
  });

  const { publish, messages: chatMessages } = usePubSub("chat-message");

  // Get teacher and students from VideoSDK participants
  const teacher =
    participants.size > 0 ? Array.from(participants.values())[0] : null;
  const students = Array.from(participants.values()).slice(1);

  // Get local participant's media status
  const isMicOn = localParticipant?.micOn || false;
  const isWebcamOn = localParticipant?.webcamOn || false;
  const isScreenShareOn = false; // We'll track this with local state if needed

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle chat messages from VideoSDK
  useEffect(() => {
    if (chatMessages && chatMessages.length > 0) {
      const newMessages = chatMessages.map((msg) => ({
        id: msg.id,
        sender: msg.senderName,
        message: msg.message,
        timestamp: new Date(msg.timestamp),
        isTeacher: msg.senderName === "Dr. Sarah Johnson",
      }));
      setMessages(newMessages);
    }
  }, [chatMessages]);

  // Join meeting on component mount
  useEffect(() => {
    const joinMeeting = async () => {
      try {
        setIsConnecting(true);
        setMeetingError(null);

        if (!roomID) {
          throw new Error("No room ID provided");
        }

        console.log("Joining meeting with roomID:", roomID);
        console.log("VideoSDK Config:", VIDEO_SDK_CONFIG);

        // Join the meeting
        await join();

        console.log("Join call completed");
      } catch (error) {
        console.error("Failed to join meeting:", error);
        setMeetingError(
          error instanceof Error ? error.message : "Failed to join meeting"
        );
        setIsConnecting(false);
      }
    };

    if (!isJoined && !isConnecting && roomID) {
      joinMeeting();
    }
  }, [join, isJoined, isConnecting, roomID]);

  // Debug meeting state
  useEffect(() => {
    console.log("Meeting state:", {
      isJoined,
      isConnecting,
      participantsCount: participants.size,
      localParticipant: localParticipant
        ? {
            id: localParticipant.id,
            displayName: localParticipant.displayName,
            micOn: localParticipant.micOn,
            webcamOn: localParticipant.webcamOn,
          }
        : null,
    });

    // Test local camera access if meeting is joined
    if (isJoined && localParticipant) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: true })
        .then((stream) => {
          console.log(
            "Local camera test successful:",
            stream.getTracks().length,
            "tracks"
          );
          stream.getTracks().forEach((track) => {
            console.log("Track:", track.kind, track.enabled, track.readyState);
          });
        })
        .catch((error) => {
          console.error("Local camera test failed:", error);
        });
    }
  }, [isJoined, isConnecting, participants.size, localParticipant]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        sender: localParticipant?.displayName || "You",
        message: newMessage,
        timestamp: new Date(),
        isTeacher: localParticipant?.displayName === "Dr. Sarah Johnson",
      };
      setMessages((prev) => [...prev, message]);
      setNewMessage("");
      // Publish message to other participants
      publish(newMessage, { persist: true });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const nextStudents = () => {
    setCurrentStudentIndex((prev) =>
      prev + 4 >= students.length ? 0 : prev + 4
    );
  };

  const prevStudents = () => {
    setCurrentStudentIndex((prev) =>
      prev - 4 < 0 ? Math.max(0, students.length - 4) : prev - 4
    );
  };

  const currentStudents = students.slice(
    currentStudentIndex,
    currentStudentIndex + 4
  );

  // Show loading state
  if (isConnecting) {
    return (
      <div className={styles.lessonContainer}>
        <Container fluid className={styles.mainContainer}>
          <Stack align="center" justify="center" h="100vh">
            <Loader size="xl" color="blue" />
            <Text size="lg" c="dimmed">
              Joining lesson...
            </Text>
          </Stack>
        </Container>
      </div>
    );
  }

  // Show error state
  if (meetingError) {
    return (
      <div className={styles.lessonContainer}>
        <Container fluid className={styles.mainContainer}>
          <Stack align="center" justify="center" h="100vh">
            <Alert
              icon={<IconAlertCircle size={16} />}
              title="Connection Error"
              color="red"
            >
              {meetingError}
            </Alert>
            <Button onClick={() => window.location.reload()}>
              Retry Connection
            </Button>
          </Stack>
        </Container>
      </div>
    );
  }

  return (
    <div className={styles.lessonContainer}>
      <Container fluid className={styles.mainContainer}>
        <Grid gutter={0} className={styles.grid}>
          {/* Main Video Area */}
          <Grid.Col span={9} className={styles.videoSection}>
            <Stack gap="md" className={styles.videoStack}>
              {/* Teacher's Screen (Theatre Mode) */}
              <Paper
                className={styles.teacherVideoContainer}
                radius="lg"
                withBorder
              >
                <div className={styles.videoWrapper}>
                  {teacher ? (
                    <VideoParticipant
                      participantId={teacher.id}
                      isTeacher={true}
                    />
                  ) : (
                    <div className={styles.teacherVideo}>
                      <Stack align="center" justify="center" h="100%">
                        <Loader size="lg" color="white" />
                        <Text c="white" size="sm">
                          Waiting for teacher...
                        </Text>
                      </Stack>
                    </div>
                  )}

                  {/* Video Controls Overlay */}
                  <div className={styles.videoControls}>
                    <Group
                      justify="space-between"
                      align="center"
                      className={styles.controlsGroup}
                    >
                      <Group gap="sm">
                        <Tooltip label={isMicOn ? "Mute" : "Unmute"}>
                          <ActionIcon
                            onClick={() => toggleMic()}
                            className={`${styles.controlButton} ${
                              localParticipant?.micOn
                                ? styles.active
                                : styles.inactive
                            }`}
                            size="lg"
                            radius="xl"
                          >
                            {localParticipant?.micOn ? (
                              <IconMicrophone size={20} />
                            ) : (
                              // <IconTrash />
                              <IconMicrophoneOff size={20} />
                            )}
                          </ActionIcon>
                        </Tooltip>

                        <Tooltip
                          label={
                            localParticipant?.webcamOn
                              ? "Turn off camera"
                              : "Turn on camera"
                          }
                        >
                          <ActionIcon
                            onClick={() => toggleWebcam()}
                            className={`${styles.controlButton} ${
                              localParticipant?.webcamOn
                                ? styles.active
                                : styles.inactive
                            }`}
                            size="lg"
                            radius="xl"
                          >
                            {localParticipant?.webcamOn ? (
                              <IconVideo size={20} />
                            ) : (
                              <IconVideoOff size={20} />
                            )}
                          </ActionIcon>
                        </Tooltip>

                        <Tooltip
                          label={
                            isScreenShareOn ? "Stop sharing" : "Share screen"
                          }
                        >
                          <ActionIcon
                            onClick={() => toggleScreenShare()}
                            className={`${styles.controlButton} ${
                              isScreenShareOn ? styles.active : styles.inactive
                            }`}
                            size="lg"
                            radius="xl"
                          >
                            {isScreenShareOn ? (
                              <IconScreenShareOff size={20} />
                            ) : (
                              <IconScreenShare size={20} />
                            )}
                          </ActionIcon>
                        </Tooltip>
                      </Group>

                      <Group gap="sm">
                        <Tooltip label="Settings">
                          <ActionIcon
                            className={styles.controlButton}
                            size="lg"
                            radius="xl"
                          >
                            <IconSettings size={20} />
                          </ActionIcon>
                        </Tooltip>

                        <Tooltip
                          label={
                            isFullscreen ? "Exit fullscreen" : "Fullscreen"
                          }
                        >
                          <ActionIcon
                            onClick={() => setIsFullscreen(!isFullscreen)}
                            className={styles.controlButton}
                            size="lg"
                            radius="xl"
                          >
                            {isFullscreen ? (
                              <IconMinimize size={20} />
                            ) : (
                              <IconMaximize size={20} />
                            )}
                          </ActionIcon>
                        </Tooltip>
                      </Group>
                    </Group>
                  </div>

                  {/* Teacher Info Overlay */}
                  {teacher && (
                    <div className={styles.teacherInfo}>
                      <Group gap="sm" align="center">
                        <Avatar size="sm" radius="xl">
                          {teacher.displayName?.charAt(0)}
                        </Avatar>
                        <Text size="sm" fw={600} c="white">
                          {teacher.displayName}
                        </Text>
                        <Badge size="xs" variant="light" color="yellow">
                          <IconCrown size={12} />
                          Teacher
                          {isMicOn ? "Yes" : "No"}
                        </Badge>
                      </Group>
                    </div>
                  )}
                </div>
              </Paper>

              {/* Students Carousel */}
              <Paper className={styles.studentsCarousel} radius="lg" withBorder>
                <Group
                  justify="space-between"
                  align="center"
                  className={styles.carouselHeader}
                >
                  <Text size="sm" fw={600} c="dimmed">
                    Students ({students.length})
                  </Text>
                  {students.length > 4 && (
                    <Group gap="xs">
                      <ActionIcon
                        onClick={prevStudents}
                        className={styles.carouselButton}
                        size="sm"
                        radius="xl"
                      >
                        <IconChevronLeft size={16} />
                      </ActionIcon>
                      <ActionIcon
                        onClick={nextStudents}
                        className={styles.carouselButton}
                        size="sm"
                        radius="xl"
                      >
                        <IconChevronRight size={16} />
                      </ActionIcon>
                    </Group>
                  )}
                </Group>

                <Group gap="md" className={styles.studentsGrid}>
                  <AnimatePresence mode="wait">
                    {currentStudents.map((student, index) => (
                      <motion.div
                        key={student.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={styles.studentCard}
                      >
                        <Card
                          className={styles.studentVideoCard}
                          radius="md"
                          withBorder
                        >
                          <VideoParticipant participantId={student.id} />
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </Group>
              </Paper>
            </Stack>
          </Grid.Col>

          {/* Right Sidebar */}
          <Grid.Col span={3} className={styles.sidebar}>
            <Paper className={styles.sidebarContent} radius="lg" withBorder>
              <Tabs
                value={activeTab}
                onChange={(value) => setActiveTab(value || "participants")}
              >
                <Tabs.List className={styles.tabsList}>
                  <Tabs.Tab
                    value="participants"
                    leftSection={<IconUsers size={16} />}
                    className={styles.tab}
                  >
                    Participants
                  </Tabs.Tab>
                  <Tabs.Tab
                    value="chat"
                    leftSection={<IconMessageCircle size={16} />}
                    className={styles.tab}
                  >
                    Chat
                  </Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="participants" className={styles.tabPanel}>
                  <ScrollArea h={600} className={styles.participantsList}>
                    <Stack gap="sm">
                      {Array.from(participants.values()).map((participant) => (
                        <motion.div
                          key={participant.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Card
                            className={styles.participantCard}
                            radius="md"
                            withBorder
                          >
                            <Group gap="sm" align="center">
                              <Avatar size="md" radius="xl">
                                {participant.displayName?.charAt(0)}
                              </Avatar>
                              <div className={styles.participantInfo}>
                                <Group gap="xs" align="center">
                                  <Text size="sm" fw={500} truncate>
                                    {participant.displayName}{" "}
                                    {participant.id === localParticipant?.id &&
                                      "(You)"}
                                  </Text>
                                  {participant.id === teacher?.id && (
                                    <Badge
                                      size="xs"
                                      variant="light"
                                      color="yellow"
                                    >
                                      <IconCrown size={10} />
                                      Teacher
                                    </Badge>
                                  )}
                                </Group>
                                <Group gap="xs" mt={4}>
                                  {!participant.micOn && (
                                    <IconMicrophoneOff size={12} color="red" />
                                  )}
                                  {!participant.webcamOn && (
                                    <IconVideoOff size={12} color="red" />
                                  )}
                                </Group>
                              </div>
                            </Group>
                          </Card>
                        </motion.div>
                      ))}
                    </Stack>
                  </ScrollArea>
                </Tabs.Panel>

                <Tabs.Panel value="chat" className={styles.tabPanel}>
                  <div className={styles.chatContainer}>
                    <ScrollArea h={500} className={styles.messagesArea}>
                      <Stack gap="md">
                        {messages.map((message) => (
                          <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`${styles.messageItem} ${
                              message.isTeacher
                                ? styles.teacherMessage
                                : styles.studentMessage
                            }`}
                          >
                            <Group gap="sm" align="flex-start">
                              <Avatar size="sm" radius="xl">
                                {message.sender.charAt(0)}
                              </Avatar>
                              <div className={styles.messageContent}>
                                <Group gap="xs" align="center">
                                  <Text
                                    size="xs"
                                    fw={600}
                                    c={message.isTeacher ? "blue" : "dimmed"}
                                  >
                                    {message.sender}
                                  </Text>
                                  <Text size="xs" c="dimmed">
                                    {message.timestamp.toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </Text>
                                </Group>
                                <Text size="sm" mt={4}>
                                  {message.message}
                                </Text>
                              </div>
                            </Group>
                          </motion.div>
                        ))}
                        <div ref={messagesEndRef} />
                      </Stack>
                    </ScrollArea>

                    <Divider my="md" />

                    <Group gap="sm" className={styles.messageInput}>
                      <TextInput
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className={styles.input}
                        rightSection={
                          <ActionIcon
                            onClick={handleSendMessage}
                            disabled={!newMessage.trim()}
                            className={styles.sendButton}
                            size="sm"
                            radius="xl"
                          >
                            <IconSend size={16} />
                          </ActionIcon>
                        }
                      />
                    </Group>
                  </div>
                </Tabs.Panel>
              </Tabs>
            </Paper>
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
};

// Wrapper component with MeetingProvider
const SingleLesson: React.FC = () => {
  const roomID = "nk73-nnm1-kaws";

  if (!roomID) {
    return (
      <div className={styles.lessonContainer}>
        <Container fluid className={styles.mainContainer}>
          <Stack align="center" justify="center" h="100vh">
            <Alert
              icon={<IconAlertCircle size={16} />}
              title="Missing Room Data"
              color="red"
            >
              No room ID provided. Please provide valid room data.
            </Alert>
          </Stack>
        </Container>
      </div>
    );
  }

  return (
    <MeetingProvider
      config={{
        meetingId: roomID,
        micEnabled: true,
        webcamEnabled: true,
        name: "Student",
        debugMode: false,
      }}
      token={VIDEO_SDK_CONFIG.token}
    >
      <SingleLessonContent roomID={roomID} />
    </MeetingProvider>
  );
};

export default SingleLesson;
