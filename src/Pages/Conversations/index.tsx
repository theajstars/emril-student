import React, { useState, useEffect, useMemo } from "react";

import { Container as MuiContainer } from "@mui/material";

import {
  Container,
  Paper,
  Grid,
  Stack,
  Group,
  Text,
  Title,
  TextInput,
  ActionIcon,
  Badge,
  Avatar,
  Box,
  ScrollArea,
  Divider,
  Button,
  Loader,
  Center,
  Flex,
  Card,
  Transition,
  UnstyledButton,
  Indicator,
  Tooltip,
  Menu,
  Textarea,
  Burger,
  Drawer,
} from "@mantine/core";
import {
  IconSearch,
  IconSend,
  IconDots,
  IconPin,
  IconArchive,
  IconTrash,
  IconMessageCircle,
  IconUsers,
  IconClock,
  IconCheck,
  IconChecks,
  IconPlus,
  IconArrowLeft,
  IconPhone,
  IconVideo,
  IconMoodSmile,
  IconPaperclip,
  IconUserPlus,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDisclosure, useViewportSize } from "@mantine/hooks";

import "./styles.scss";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { PaginatedResponse } from "../../Lib/responses";
import { ConversationProps, PaginationProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";

// Mock data for demonstration (remove when API is integrated)
const mockUsers = [
  { id: "1", name: "Dr. Sarah Johnson", role: "Teacher", avatar: null },
  { id: "2", name: "Mike Chen", role: "Student", avatar: null },
  { id: "3", name: "Emma Wilson", role: "Support", avatar: null },
  { id: "4", name: "Prof. David Smith", role: "Teacher", avatar: null },
];

const mockMessages = [
  {
    id: "1",
    senderID: "2",
    message: "Hi! I have a question about today's lesson.",
    createdAt: Date.now() - 300000,
    isRead: true,
  },
  {
    id: "2",
    senderID: "1",
    message: "Of course! What would you like to know?",
    createdAt: Date.now() - 240000,
    isRead: true,
  },
  {
    id: "3",
    senderID: "2",
    message:
      "I'm struggling with the advanced concepts we covered. Could you explain the difference between async and sync operations again?",
    createdAt: Date.now() - 180000,
    isRead: false,
  },
];

const Conversations: React.FC = () => {
  const { width } = useViewportSize();
  const isMobile = width < 768;
  const [opened, { open, close }] = useDisclosure(false);

  const [pagination, setPagination] = useState<PaginationProps>({
    page: 1,
    limit: 20,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedConversation, setSelectedConversation] = useState<
    string | null
  >(null);
  const [newMessage, setNewMessage] = useState("");
  const [showConversationsList, setShowConversationsList] = useState(!isMobile);

  const {
    data: conversations,
    isLoading: isLoadingConversations,
    reloadData: reloadConversations,
  } = usePerformRequest<PaginatedResponse<ConversationProps[]>>({
    method: Endpoints.GetConversations(pagination.page, pagination.limit)
      .method,
    route: Endpoints.GetConversations(pagination.page, pagination.limit).route,
  });

  // Mock conversations with enhanced data
  const mockConversations: ConversationProps[] = [
    {
      id: "1",
      participants: ["1", "2"],
      createdAt: Date.now() - 86400000,
      lastMessageOn: Date.now() - 180000,
      lastMessage: {
        message:
          "I'm struggling with the advanced concepts we covered. Could you explain...",
        senderID: "2",
        createdAt: Date.now() - 180000,
      },
    },
    {
      id: "2",
      participants: ["3", "current-user"],
      createdAt: Date.now() - 172800000,
      lastMessageOn: Date.now() - 3600000,
      lastMessage: {
        message: "Thank you for your help with the technical issue!",
        senderID: "3",
        createdAt: Date.now() - 3600000,
      },
    },
    {
      id: "3",
      participants: ["4", "current-user"],
      createdAt: Date.now() - 259200000,
      lastMessageOn: Date.now() - 7200000,
      lastMessage: {
        message: "Don't forget about the assignment deadline next week.",
        senderID: "4",
        createdAt: Date.now() - 7200000,
      },
    },
  ];

  const filteredConversations = useMemo(() => {
    const conversationsToUse = conversations?.data || mockConversations;
    return conversationsToUse.filter((conv) => {
      const participant = mockUsers.find((user) =>
        conv.participants.some((p) => p === user.id)
      );
      return (
        !searchQuery ||
        participant?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conv.lastMessage?.message
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    });
  }, [conversations, searchQuery]);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${Math.floor(diffHours)}h ago`;
    if (diffHours < 48) return "Yesterday";
    return date.toLocaleDateString();
  };

  const getUserFromConversation = (conv: ConversationProps) => {
    const otherParticipant = conv.participants.find(
      (p) => p !== "current-user"
    );
    return (
      mockUsers.find((user) => user.id === otherParticipant) || mockUsers[0]
    );
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    // Here you would typically send the message via API
    console.log("Sending message:", newMessage);
    setNewMessage("");
  };

  const handleConversationSelect = (conversationId: string) => {
    setSelectedConversation(conversationId);
    if (isMobile) {
      setShowConversationsList(false);
    }
  };

  const handleBackToList = () => {
    setSelectedConversation(null);
    setShowConversationsList(true);
  };

  const renderConversationsList = () => (
    <Paper className="conversations-sidebar" radius="md" p="lg" h="100%">
      <Stack gap="lg" h="100%">
        {/* Header */}
        <Group justify="space-between" align="center">
          <Group>
            <Avatar
              size="lg"
              radius="md"
              variant="gradient"
              gradient={{ from: "violet", to: "cyan", deg: 45 }}
            >
              <IconMessageCircle size={24} />
            </Avatar>
            <div>
              <Title order={2} className="conversations-title">
                Messages
              </Title>
              <Text size="sm" c="dimmed">
                {filteredConversations.length} conversations
              </Text>
            </div>
          </Group>
        </Group>

        {/* Search */}
        <TextInput
          placeholder="Search conversations..."
          leftSection={<IconSearch size={16} />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          radius="md"
          className="search-input"
        />

        {/* Conversations List */}
        <ScrollArea flex={1} scrollbarSize={4} className="conversations-scroll">
          <Stack gap="xs">
            {isLoadingConversations ? (
              <Center py="xl">
                <Stack align="center" gap="md">
                  <Loader size="lg" />
                  <Text c="dimmed">Loading conversations...</Text>
                </Stack>
              </Center>
            ) : filteredConversations.length > 0 ? (
              filteredConversations.map((conversation, index) => {
                const user = getUserFromConversation(conversation);
                const isSelected = selectedConversation === conversation.id;
                const hasUnread =
                  !conversation.lastMessage || Math.random() > 0.5; // Mock unread status

                return (
                  <motion.div
                    key={conversation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <UnstyledButton
                      className={`conversation-item ${
                        isSelected ? "selected" : ""
                      }`}
                      onClick={() => handleConversationSelect(conversation.id)}
                      w="100%"
                    >
                      <Group gap="md" w="100%" wrap="nowrap">
                        <Indicator
                          disabled={!hasUnread}
                          color="red"
                          size={8}
                          offset={7}
                          position="top-end"
                        >
                          <Avatar
                            size="lg"
                            radius="md"
                            src={user.avatar}
                            color="blue"
                          >
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </Avatar>
                        </Indicator>

                        <Box flex={1} style={{ minWidth: 0 }}>
                          <Group
                            justify="space-between"
                            align="flex-start"
                            mb={4}
                          >
                            <Text fw={hasUnread ? 600 : 400} size="sm" truncate>
                              {user.name}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {formatTime(
                                conversation.lastMessageOn ||
                                  conversation.createdAt
                              )}
                            </Text>
                          </Group>

                          <Group justify="space-between" align="center">
                            <Text
                              size="xs"
                              c="dimmed"
                              lineClamp={1}
                              fw={hasUnread ? 500 : 400}
                            >
                              {conversation.lastMessage?.message ||
                                "Start a conversation"}
                            </Text>
                            {hasUnread && (
                              <Badge size="xs" circle color="red">
                                {Math.floor(Math.random() * 5) + 1}
                              </Badge>
                            )}
                          </Group>

                          <Group gap={4} mt={4}>
                            <Badge
                              size="xs"
                              variant="light"
                              radius="sm"
                              color={
                                user.role === "Teacher"
                                  ? "blue"
                                  : user.role === "Support"
                                  ? "green"
                                  : "gray"
                              }
                            >
                              {user.role}
                            </Badge>
                          </Group>
                        </Box>
                      </Group>
                    </UnstyledButton>
                  </motion.div>
                );
              })
            ) : (
              <Paper className="empty-state" p="xl" radius="md">
                <Stack align="center" gap="md">
                  <Avatar size={60} radius="md" color="gray">
                    <IconMessageCircle size={30} />
                  </Avatar>
                  <div style={{ textAlign: "center" }}>
                    <Text fw={500} mb={4}>
                      No conversations found
                    </Text>
                    <Text size="sm" c="dimmed">
                      {searchQuery
                        ? "Try adjusting your search"
                        : "Start a new conversation"}
                    </Text>
                  </div>
                </Stack>
              </Paper>
            )}
          </Stack>
        </ScrollArea>
      </Stack>
    </Paper>
  );

  const renderChatArea = () => {
    if (!selectedConversation) {
      return (
        <Paper className="chat-welcome" radius="md" p="xl" h="100%">
          <Center h="100%">
            <Stack align="center" gap="xl">
              <Avatar
                size={100}
                radius="md"
                variant="gradient"
                gradient={{ from: "violet", to: "cyan", deg: 45 }}
                className="welcome-avatar"
              >
                <IconMessageCircle size={50} />
              </Avatar>
              <div style={{ textAlign: "center" }}>
                <Title order={2} mb="md" className="welcome-title">
                  Welcome to Messages
                </Title>
                <Text size="lg" c="dimmed" maw={400}>
                  Select a conversation from the sidebar to start chatting, or
                  create a new conversation to connect with teachers and
                  support.
                </Text>
              </div>
              <Button
                size="lg"
                radius="md"
                variant="gradient"
                gradient={{ from: "violet", to: "cyan", deg: 45 }}
                leftSection={<IconUserPlus size={20} />}
              >
                Start New Conversation
              </Button>
            </Stack>
          </Center>
        </Paper>
      );
    }

    const conversation = filteredConversations.find(
      (c) => c.id === selectedConversation
    );
    const user = conversation
      ? getUserFromConversation(conversation)
      : mockUsers[0];

    return (
      <Paper className="chat-area" radius="md" h="100%">
        <Stack gap={0} h="100%">
          {/* Chat Header */}
          <Group className="chat-header" justify="space-between" p="lg">
            <Group>
              {isMobile && (
                <ActionIcon
                  variant="subtle"
                  color="gray"
                  onClick={handleBackToList}
                  className="back-button"
                >
                  <IconArrowLeft size={18} />
                </ActionIcon>
              )}
              <Group gap="md">
                <Indicator
                  color="green"
                  size={8}
                  offset={5}
                  position="bottom-end"
                >
                  <Avatar size="lg" radius="md" src={user.avatar} color="blue">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </Avatar>
                </Indicator>
                <div>
                  <Text fw={500} size="lg">
                    {user.name}
                  </Text>
                  <Group gap={4}>
                    <Badge
                      size="sm"
                      variant="light"
                      radius="sm"
                      color={
                        user.role === "Teacher"
                          ? "blue"
                          : user.role === "Support"
                          ? "green"
                          : "gray"
                      }
                    >
                      {user.role}
                    </Badge>
                    <Text size="xs" c="green">
                      ● Online
                    </Text>
                  </Group>
                </div>
              </Group>
            </Group>

            <Group>
              <Tooltip label="Voice call">
                <ActionIcon variant="subtle" color="blue" size="lg">
                  <IconPhone size={18} />
                </ActionIcon>
              </Tooltip>
              <Tooltip label="Video call">
                <ActionIcon variant="subtle" color="blue" size="lg">
                  <IconVideo size={18} />
                </ActionIcon>
              </Tooltip>
              <Menu>
                <Menu.Target>
                  <ActionIcon variant="subtle" color="gray" size="lg">
                    <IconDots size={18} />
                  </ActionIcon>
                </Menu.Target>
                <Menu.Dropdown>
                  <Menu.Item leftSection={<IconPin size={16} />}>
                    Pin conversation
                  </Menu.Item>
                  <Menu.Item leftSection={<IconArchive size={16} />}>
                    Archive
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item leftSection={<IconTrash size={16} />} color="red">
                    Delete
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            </Group>
          </Group>

          <Divider />

          {/* Messages Area */}
          <ScrollArea flex={1} p="lg" className="messages-area">
            <Stack gap="md">
              {mockMessages.map((message, index) => {
                const isOwn = message.senderID === "current-user";
                const sender = mockUsers.find((u) => u.id === message.senderID);

                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`message-wrapper ${isOwn ? "own" : "other"}`}
                  >
                    <Group
                      justify={isOwn ? "flex-end" : "flex-start"}
                      align="flex-end"
                      gap="xs"
                      wrap="nowrap"
                    >
                      {!isOwn && (
                        <Avatar
                          size="sm"
                          radius="md"
                          src={sender?.avatar}
                          color="blue"
                        >
                          {sender?.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("") || "U"}
                        </Avatar>
                      )}

                      <Box
                        className={`message-bubble ${isOwn ? "own" : "other"}`}
                        maw="70%"
                      >
                        <Text size="sm" style={{ wordBreak: "break-word" }}>
                          {message.message}
                        </Text>
                        <Group
                          justify="space-between"
                          align="center"
                          mt={4}
                          gap="xs"
                        >
                          <Text size="xs" c="dimmed">
                            {formatTime(message.createdAt)}
                          </Text>
                          {isOwn && (
                            <Box c={message.isRead ? "blue" : "dimmed"}>
                              {message.isRead ? (
                                <IconChecks size={12} />
                              ) : (
                                <IconCheck size={12} />
                              )}
                            </Box>
                          )}
                        </Group>
                      </Box>
                    </Group>
                  </motion.div>
                );
              })}
            </Stack>
          </ScrollArea>

          <Divider />

          {/* Message Input */}
          <Box className="message-input-area" p="lg">
            <Group gap="md" align="flex-end">
              <ActionIcon variant="subtle" color="gray" size="lg">
                <IconPaperclip size={18} />
              </ActionIcon>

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
                maxRows={4}
                radius="md"
                flex={1}
                className="message-textarea"
              />

              <ActionIcon variant="subtle" color="gray" size="lg">
                <IconMoodSmile size={18} />
              </ActionIcon>

              <ActionIcon
                size="lg"
                radius="md"
                variant="gradient"
                gradient={{ from: "violet", to: "cyan", deg: 45 }}
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="send-button"
              >
                <IconSend size={18} />
              </ActionIcon>
            </Group>
          </Box>
        </Stack>
      </Paper>
    );
  };

  return (
    <MuiContainer maxWidth="xl">
      <Container
        size="xl"
        className="conversations-container"
        h="100vh"
        pt="xl"
      >
        {isMobile ? (
          <>
            <Drawer
              opened={showConversationsList && !selectedConversation}
              onClose={() => setShowConversationsList(false)}
              size="100%"
              padding={0}
              className="mobile-conversations-drawer"
            >
              {renderConversationsList()}
            </Drawer>

            <Box h="100%">
              {!selectedConversation ? (
                <Button
                  fullWidth
                  size="lg"
                  variant="gradient"
                  gradient={{ from: "violet", to: "cyan", deg: 45 }}
                  onClick={() => setShowConversationsList(true)}
                  leftSection={<IconMessageCircle size={20} />}
                  radius="md"
                >
                  Open Conversations
                </Button>
              ) : (
                renderChatArea()
              )}
            </Box>
          </>
        ) : (
          <Grid gutter="lg" h="100%">
            <Grid.Col span={4}>{renderConversationsList()}</Grid.Col>
            <Grid.Col span={8}>{renderChatArea()}</Grid.Col>
          </Grid>
        )}
      </Container>
    </MuiContainer>
  );
};

export default Conversations;
