import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Grid,
  Paper,
  Text,
  Button,
  Group,
  Stack,
  Box,
  Divider,
  Badge,
  Avatar,
  TextInput,
  ActionIcon,
  ScrollArea,
  Card,
  Title,
  List,
  ThemeIcon,
  Modal,
  Textarea,
  Tabs,
  Flex,
  Center,
  Loader,
  Alert,
  Tooltip,
  Menu,
  rem,
} from "@mantine/core";
import {
  IconVideo,
  IconVideoOff,
  IconMicrophone,
  IconMicrophoneOff,
  IconMessageCircle,
  IconSend,
  IconUsers,
  IconBook,
  IconFileText,
  IconDownload,
  IconShare,
  IconSettings,
  IconVolume,
  IconVolumeOff,
  IconScreenShare,
  IconScreenShareOff,
  IconHandStop,
  IconX,
  IconMaximize,
  IconMinimize,
  IconChevronRight,
  IconChevronLeft,
  IconCalendar,
  IconClock,
  IconUser,
  IconCheck,
  IconAlertCircle,
} from "@tabler/icons-react";
import {
  MeetingProvider,
  useMeeting,
  useParticipant,
} from "@videosdk.live/react-sdk";
import { motion, AnimatePresence } from "framer-motion";

// Mock lesson data - replace with actual API call
const mockLessonData = {
  id: "lesson-123",
  title: "Advanced React Hooks and State Management",
  description:
    "Learn advanced React patterns including custom hooks, context API, and state management best practices.",
  duration: "90 minutes",
  instructor: {
    name: "Dr. Sarah Johnson",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    title: "Senior React Developer",
  },
  materials: [
    { id: 1, name: "React Hooks Cheat Sheet", type: "pdf", url: "#" },
    { id: 2, name: "State Management Examples", type: "zip", url: "#" },
    { id: 3, name: "Practice Exercises", type: "doc", url: "#" },
  ],
  agenda: [
    "Introduction to Custom Hooks",
    "Context API Deep Dive",
    "State Management Patterns",
    "Performance Optimization",
    "Q&A Session",
  ],
  participants: [
    {
      id: 1,
      name: "Alex Chen",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      status: "online",
    },
    {
      id: 2,
      name: "Maria Garcia",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      status: "online",
    },
    {
      id: 3,
      name: "David Kim",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      status: "away",
    },
  ],
};

// Video Participant Component
const ParticipantView: React.FC<{ participantId: string }> = ({
  participantId,
}) => {
  const { webcamStream, micStream, webcamOn, micOn, isLocal, displayName } =
    useParticipant(participantId);
  const webcamRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (webcamRef.current && webcamStream) {
      webcamRef.current.srcObject = webcamStream as unknown as MediaStream;
    }
  }, [webcamStream]);

  return (
    <Card
      shadow="sm"
      padding="xs"
      radius="md"
      style={{
        position: "relative",
        background:
          "linear-gradient(135deg, var(--card-bg) 0%, var(--bg-secondary) 100%)",
        border: "1px solid var(--border-color)",
      }}
    >
      <video
        ref={webcamRef}
        autoPlay
        muted={isLocal}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "8px",
          backgroundColor: "var(--bg-tertiary)",
        }}
      />

      <Group
        justify="space-between"
        style={{ position: "absolute", bottom: 8, left: 8, right: 8 }}
      >
        <Text
          size="xs"
          c="white"
          style={{ textShadow: "0 1px 2px rgba(0,0,0,0.8)" }}
        >
          {displayName} {isLocal && "(You)"}
        </Text>
        <Group gap={4}>
          {!micOn && (
            <ThemeIcon size="xs" color="red" variant="filled" radius="xl">
              <IconMicrophoneOff size={12} />
            </ThemeIcon>
          )}
          {!webcamOn && (
            <ThemeIcon size="xs" color="red" variant="filled" radius="xl">
              <IconVideoOff size={12} />
            </ThemeIcon>
          )}
        </Group>
      </Group>
    </Card>
  );
};

// Chat Message Component
const ChatMessage: React.FC<{ message: any }> = ({ message }) => (
  <Box mb="md">
    <Group gap="xs" mb={4}>
      <Avatar size="sm" src={message.avatar} radius="xl">
        {message.name.charAt(0)}
      </Avatar>
      <Text size="sm" fw={500} c="var(--text-primary)">
        {message.name}
      </Text>
      <Text size="xs" c="var(--text-muted)">
        {new Date(message.timestamp).toLocaleTimeString()}
      </Text>
    </Group>
    <Text size="sm" c="var(--text-secondary)" style={{ marginLeft: 40 }}>
      {message.text}
    </Text>
  </Box>
);

// Main Lesson Component
const SingleLesson: React.FC = () => {
  const { lessonID } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("video");
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      avatar: mockLessonData.instructor.avatar,
      text: "Welcome everyone! Let's get started with today's lesson on React Hooks.",
      timestamp: new Date().getTime() - 300000,
    },
    {
      id: 2,
      name: "Alex Chen",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      text: "Excited to learn about custom hooks!",
      timestamp: new Date().getTime() - 240000,
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);

  // VideoSDK Meeting Token - Replace with your actual token generation
  const token = "YOUR_VIDEOSDK_TOKEN"; // Replace with actual token

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        name: "You",
        avatar: "",
        text: newMessage,
        timestamp: new Date().getTime(),
      };
      setChatMessages([...chatMessages, message]);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <MeetingProvider
      config={{
        meetingId: lessonID || "default-meeting",
        micEnabled: true,
        webcamEnabled: true,
        name: "Student",
        debugMode: false,
      }}
      token={token}
    >
      <Container fluid style={{ height: "100vh", padding: 0 }}>
        <Grid gutter={0} style={{ height: "100%" }}>
          {/* Main Video Area */}
          <Grid.Col span={isFullscreen ? 12 : 8} style={{ height: "100vh" }}>
            <Paper
              shadow="xs"
              style={{
                height: "100%",
                background:
                  "linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header */}
              <Box
                p="md"
                style={{
                  background: "var(--card-bg)",
                  borderBottom: "1px solid var(--border-color)",
                }}
              >
                <Group justify="space-between" align="center">
                  <Group>
                    <Button
                      variant="subtle"
                      leftSection={<IconChevronLeft size={16} />}
                      onClick={() => navigate(-1)}
                    >
                      Back to Course
                    </Button>
                    <Divider orientation="vertical" />
                    <Stack gap={0}>
                      <Text fw={600} size="lg" c="var(--text-primary)">
                        {mockLessonData.title}
                      </Text>
                      <Group gap="xs">
                        <IconClock size={14} />
                        <Text size="sm" c="var(--text-muted)">
                          {mockLessonData.duration}
                        </Text>
                        <Badge color="green" variant="light" size="sm">
                          Live
                        </Badge>
                      </Group>
                    </Stack>
                  </Group>

                  <Group>
                    <Tooltip label="Participants">
                      <ActionIcon
                        variant="subtle"
                        onClick={() => setShowParticipants(!showParticipants)}
                      >
                        <IconUsers size={20} />
                      </ActionIcon>
                    </Tooltip>
                    <Tooltip
                      label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                    >
                      <ActionIcon
                        variant="subtle"
                        onClick={() => setIsFullscreen(!isFullscreen)}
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
              </Box>

              {/* Video Grid */}
              <Box style={{ flex: 1, padding: "16px", overflow: "hidden" }}>
                <Grid gutter="md" style={{ height: "100%" }}>
                  <Grid.Col span={12}>
                    <Box
                      style={{
                        height: "calc(100vh - 200px)",
                        position: "relative",
                      }}
                    >
                      <Grid gutter="md" style={{ height: "100%" }}>
                        {/* Main Video */}
                        <Grid.Col span={8}>
                          <ParticipantView participantId="main" />
                        </Grid.Col>

                        {/* Side Videos */}
                        <Grid.Col span={4}>
                          <Stack gap="md" style={{ height: "100%" }}>
                            <ParticipantView participantId="participant1" />
                            <ParticipantView participantId="participant2" />
                          </Stack>
                        </Grid.Col>
                      </Grid>
                    </Box>
                  </Grid.Col>
                </Grid>
              </Box>

              {/* Controls */}
              <Box
                p="md"
                style={{
                  background: "var(--card-bg)",
                  borderTop: "1px solid var(--border-color)",
                }}
              >
                <Group justify="center" gap="lg">
                  <Tooltip label="Toggle Microphone">
                    <ActionIcon
                      size="xl"
                      variant="filled"
                      color="blue"
                      radius="xl"
                    >
                      <IconMicrophone size={24} />
                    </ActionIcon>
                  </Tooltip>

                  <Tooltip label="Toggle Camera">
                    <ActionIcon
                      size="xl"
                      variant="filled"
                      color="blue"
                      radius="xl"
                    >
                      <IconVideo size={24} />
                    </ActionIcon>
                  </Tooltip>

                  <Tooltip label="Share Screen">
                    <ActionIcon
                      size="xl"
                      variant="subtle"
                      color="gray"
                      radius="xl"
                    >
                      <IconScreenShare size={24} />
                    </ActionIcon>
                  </Tooltip>

                  <Tooltip label={isHandRaised ? "Lower Hand" : "Raise Hand"}>
                    <ActionIcon
                      size="xl"
                      variant={isHandRaised ? "filled" : "subtle"}
                      color={isHandRaised ? "yellow" : "gray"}
                      radius="xl"
                      onClick={() => setIsHandRaised(!isHandRaised)}
                    >
                      <IconHandStop size={24} />
                    </ActionIcon>
                  </Tooltip>

                  <Tooltip label="Settings">
                    <ActionIcon
                      size="xl"
                      variant="subtle"
                      color="gray"
                      radius="xl"
                    >
                      <IconSettings size={24} />
                    </ActionIcon>
                  </Tooltip>
                </Group>
              </Box>
            </Paper>
          </Grid.Col>

          {/* Sidebar */}
          {!isFullscreen && (
            <Grid.Col span={4} style={{ height: "100vh" }}>
              <Paper
                shadow="xs"
                style={{
                  height: "100%",
                  background: "var(--card-bg)",
                  borderLeft: "1px solid var(--border-color)",
                }}
              >
                <Tabs
                  value={activeTab}
                  onChange={(value) => setActiveTab(value || "video")}
                >
                  <Tabs.List
                    style={{ borderBottom: "1px solid var(--border-color)" }}
                  >
                    <Tabs.Tab
                      value="chat"
                      leftSection={<IconMessageCircle size={16} />}
                      style={{ flex: 1 }}
                    >
                      Chat
                    </Tabs.Tab>
                    <Tabs.Tab
                      value="materials"
                      leftSection={<IconBook size={16} />}
                      style={{ flex: 1 }}
                    >
                      Materials
                    </Tabs.Tab>
                    <Tabs.Tab
                      value="participants"
                      leftSection={<IconUsers size={16} />}
                      style={{ flex: 1 }}
                    >
                      People
                    </Tabs.Tab>
                  </Tabs.List>

                  <Tabs.Panel
                    value="chat"
                    p="md"
                    style={{ height: "calc(100vh - 200px)" }}
                  >
                    <Stack style={{ height: "100%" }}>
                      <Text fw={600} size="lg" mb="md">
                        Lesson Chat
                      </Text>

                      <ScrollArea style={{ flex: 1 }}>
                        <Stack gap="md">
                          {chatMessages.map((message) => (
                            <ChatMessage key={message.id} message={message} />
                          ))}
                        </Stack>
                      </ScrollArea>

                      <Group gap="xs">
                        <TextInput
                          placeholder="Type a message..."
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={handleKeyPress}
                          style={{ flex: 1 }}
                        />
                        <ActionIcon
                          variant="filled"
                          color="blue"
                          onClick={handleSendMessage}
                          disabled={!newMessage.trim()}
                        >
                          <IconSend size={16} />
                        </ActionIcon>
                      </Group>
                    </Stack>
                  </Tabs.Panel>

                  <Tabs.Panel
                    value="materials"
                    p="md"
                    style={{ height: "calc(100vh - 200px)" }}
                  >
                    <Stack style={{ height: "100%" }}>
                      <Text fw={600} size="lg" mb="md">
                        Lesson Materials
                      </Text>

                      <Card shadow="sm" p="md" mb="md">
                        <Stack gap="xs">
                          <Text fw={500} size="sm">
                            Instructor: {mockLessonData.instructor.name}
                          </Text>
                          <Text size="sm" c="var(--text-muted)">
                            {mockLessonData.instructor.title}
                          </Text>
                        </Stack>
                      </Card>

                      <Text fw={500} size="sm" mb="xs">
                        Agenda
                      </Text>
                      <List spacing="xs" mb="lg">
                        {mockLessonData.agenda.map((item, index) => (
                          <List.Item key={index}>
                            <Text size="sm">{item}</Text>
                          </List.Item>
                        ))}
                      </List>

                      <Text fw={500} size="sm" mb="xs">
                        Downloads
                      </Text>
                      <Stack gap="xs">
                        {mockLessonData.materials.map((material) => (
                          <Card
                            key={material.id}
                            shadow="xs"
                            p="sm"
                            style={{ cursor: "pointer" }}
                            onClick={() => window.open(material.url, "_blank")}
                          >
                            <Group justify="space-between">
                              <Group>
                                <IconFileText size={20} />
                                <Text size="sm">{material.name}</Text>
                              </Group>
                              <ActionIcon variant="subtle" size="sm">
                                <IconDownload size={16} />
                              </ActionIcon>
                            </Group>
                          </Card>
                        ))}
                      </Stack>
                    </Stack>
                  </Tabs.Panel>

                  <Tabs.Panel
                    value="participants"
                    p="md"
                    style={{ height: "calc(100vh - 200px)" }}
                  >
                    <Stack style={{ height: "100%" }}>
                      <Text fw={600} size="lg" mb="md">
                        Participants ({mockLessonData.participants.length + 1})
                      </Text>

                      <ScrollArea style={{ flex: 1 }}>
                        <Stack gap="md">
                          {/* Instructor */}
                          <Card shadow="xs" p="sm">
                            <Group>
                              <Avatar
                                src={mockLessonData.instructor.avatar}
                                size="md"
                              />
                              <Box style={{ flex: 1 }}>
                                <Text fw={500} size="sm">
                                  {mockLessonData.instructor.name}
                                </Text>
                                <Text size="xs" c="var(--text-muted)">
                                  Instructor
                                </Text>
                              </Box>
                              <Badge color="green" variant="light" size="xs">
                                Host
                              </Badge>
                            </Group>
                          </Card>

                          {/* Participants */}
                          {mockLessonData.participants.map((participant) => (
                            <Card key={participant.id} shadow="xs" p="sm">
                              <Group>
                                <Avatar src={participant.avatar} size="md" />
                                <Box style={{ flex: 1 }}>
                                  <Text fw={500} size="sm">
                                    {participant.name}
                                  </Text>
                                  <Text size="xs" c="var(--text-muted)">
                                    Student
                                  </Text>
                                </Box>
                                <Badge
                                  color={
                                    participant.status === "online"
                                      ? "green"
                                      : "yellow"
                                  }
                                  variant="light"
                                  size="xs"
                                >
                                  {participant.status}
                                </Badge>
                              </Group>
                            </Card>
                          ))}
                        </Stack>
                      </ScrollArea>
                    </Stack>
                  </Tabs.Panel>
                </Tabs>
              </Paper>
            </Grid.Col>
          )}
        </Grid>
      </Container>
    </MeetingProvider>
  );
};

export default SingleLesson;
