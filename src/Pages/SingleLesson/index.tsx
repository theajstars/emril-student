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
  IconUser,
  IconUsers,
  IconVideo,
  IconVideoOff,
} from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import styles from "./SingleLesson.module.scss";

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

// Video Participant Component (Mock)
const VideoParticipant: React.FC<{
  participantId: string;
  isTeacher?: boolean;
}> = ({ participantId, isTeacher = false }) => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [displayName, setDisplayName] = useState("Student");

  // Mock participant data
  useEffect(() => {
    if (isTeacher) {
      setDisplayName("Dr. Sarah Johnson");
    } else {
      setDisplayName(`Student ${participantId}`);
    }
  }, [participantId, isTeacher]);

  return (
    <div className={styles.studentVideoWrapper}>
      {isVideoOn ? (
        <div className={styles.studentVideo}>
          <div className={styles.videoPlaceholder}>
            <IconUser size={48} />
            <Text size="sm" c="dimmed" mt={8}>
              {displayName}
            </Text>
          </div>
        </div>
      ) : (
        <div className={styles.studentPlaceholder}>
          <IconUser size={32} />
        </div>
      )}

      {/* Status Indicators */}
      <div className={styles.studentStatus}>
        {!isMicOn && (
          <ActionIcon size="xs" radius="xl" className={styles.statusIcon}>
            <IconMicrophoneOff size={12} />
          </ActionIcon>
        )}
      </div>

      {/* Name */}
      <div className={styles.studentName}>
        <Text size="xs" fw={500} c="white" truncate>
          {displayName}
        </Text>
      </div>
    </div>
  );
};

// Main Lesson Component (UI Only)
const SingleLessonContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("participants");
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock participants data
  const [participants] = useState<Participant[]>([
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      isTeacher: true,
      isSpeaking: true,
      isVideoOn: true,
      isAudioOn: true,
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: "2",
      name: "Alex Chen",
      isTeacher: false,
      isSpeaking: false,
      isVideoOn: true,
      isAudioOn: true,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: "3",
      name: "Maria Garcia",
      isTeacher: false,
      isSpeaking: false,
      isVideoOn: false,
      isAudioOn: true,
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: "4",
      name: "James Wilson",
      isTeacher: false,
      isSpeaking: false,
      isVideoOn: true,
      isAudioOn: false,
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: "5",
      name: "Emma Davis",
      isTeacher: false,
      isSpeaking: false,
      isVideoOn: true,
      isAudioOn: true,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    },
  ]);

  // Local controls state
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [isCameraEnabled, setIsCameraEnabled] = useState(true);
  const [isScreenShareEnabled, setIsScreenShareEnabled] = useState(false);

  // Get teacher and students
  const teacher = participants.find((p) => p.isTeacher);
  const students = participants.filter((p) => !p.isTeacher);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Mock messages
  useEffect(() => {
    setMessages([
      {
        id: "1",
        sender: "Dr. Sarah Johnson",
        message:
          "Welcome everyone! Today we'll be covering advanced React patterns.",
        timestamp: new Date(Date.now() - 300000),
        isTeacher: true,
      },
      {
        id: "2",
        sender: "Alex Chen",
        message: "Excited to learn about this!",
        timestamp: new Date(Date.now() - 240000),
        isTeacher: false,
      },
      {
        id: "3",
        sender: "Maria Garcia",
        message: "Can we go over the previous concepts first?",
        timestamp: new Date(Date.now() - 180000),
        isTeacher: false,
      },
      {
        id: "4",
        sender: "Dr. Sarah Johnson",
        message:
          "Absolutely! Let me quickly recap the key points from last session.",
        timestamp: new Date(Date.now() - 120000),
        isTeacher: true,
      },
    ]);
  }, []);

  // Simulate joining meeting
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnecting(false);
      setIsJoined(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        sender: "You",
        message: newMessage,
        timestamp: new Date(),
        isTeacher: false,
      };
      setMessages((prev) => [...prev, message]);
      setNewMessage("");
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
                        <Tooltip label={isMicEnabled ? "Mute" : "Unmute"}>
                          <ActionIcon
                            onClick={() => setIsMicEnabled(!isMicEnabled)}
                            className={`${styles.controlButton} ${
                              isMicEnabled ? styles.active : styles.inactive
                            }`}
                            size="lg"
                            radius="xl"
                          >
                            {isMicEnabled ? (
                              <IconMicrophone size={20} />
                            ) : (
                              <IconMicrophoneOff size={20} />
                            )}
                          </ActionIcon>
                        </Tooltip>

                        <Tooltip
                          label={
                            isCameraEnabled
                              ? "Turn off camera"
                              : "Turn on camera"
                          }
                        >
                          <ActionIcon
                            onClick={() => setIsCameraEnabled(!isCameraEnabled)}
                            className={`${styles.controlButton} ${
                              isCameraEnabled ? styles.active : styles.inactive
                            }`}
                            size="lg"
                            radius="xl"
                          >
                            {isCameraEnabled ? (
                              <IconVideo size={20} />
                            ) : (
                              <IconVideoOff size={20} />
                            )}
                          </ActionIcon>
                        </Tooltip>

                        <Tooltip
                          label={
                            isScreenShareEnabled
                              ? "Stop sharing"
                              : "Share screen"
                          }
                        >
                          <ActionIcon
                            onClick={() =>
                              setIsScreenShareEnabled(!isScreenShareEnabled)
                            }
                            className={`${styles.controlButton} ${
                              isScreenShareEnabled
                                ? styles.active
                                : styles.inactive
                            }`}
                            size="lg"
                            radius="xl"
                          >
                            {isScreenShareEnabled ? (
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
                          {teacher.name.charAt(0)}
                        </Avatar>
                        <Text size="sm" fw={600} c="white">
                          {teacher.name}
                        </Text>
                        <Badge size="xs" variant="light" color="yellow">
                          <IconCrown size={12} />
                          Teacher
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
                      {participants.map((participant) => (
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
                                {participant.name.charAt(0)}
                              </Avatar>
                              <div className={styles.participantInfo}>
                                <Group gap="xs" align="center">
                                  <Text size="sm" fw={500} truncate>
                                    {participant.name}
                                  </Text>
                                  {participant.isTeacher && (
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
                                  {!participant.isAudioOn && (
                                    <IconMicrophoneOff size={12} color="red" />
                                  )}
                                  {!participant.isVideoOn && (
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

// Main component
const SingleLesson: React.FC = () => {
  return <SingleLessonContent />;
};

export default SingleLesson;
