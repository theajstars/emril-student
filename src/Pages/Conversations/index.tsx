import React, { useState, useEffect, useMemo, useContext } from "react";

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
  IconUser,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDisclosure, useViewportSize } from "@mantine/hooks";
import {
  onValue,
  ref as dbRef,
  query as dbQuery,
  orderByChild,
  limitToLast,
  off as dbOff,
} from "firebase/database";

import "./styles.scss";
import { PerformRequest, usePerformRequest } from "../../Lib/usePerformRequest";
import { PaginatedResponse } from "../../Lib/responses";
import { ConversationProps, PaginationProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";
import { Colors } from "../../Lib/data";
import {
  sendMessage,
  subscribeToMessages,
  firebaseDatabase,
} from "../../Lib/firebase";
import { MessageProps } from "../../Lib/types";
import { generateRandomString } from "../../Lib/methods";
import { AppContext } from "../Dashboard";

const Conversations: React.FC = () => {
  const context = useContext(AppContext);
  const { width } = useViewportSize();
  const isMobile = width < 768;
  const [opened, { open, close }] = useDisclosure(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedConversation, setSelectedConversation] = useState<
    string | null
  >(null);
  const [newMessage, setNewMessage] = useState("");
  const [showConversationsList, setShowConversationsList] = useState(!isMobile);

  // Check for URL parameter "c" for conversation participant
  const urlParams = new URLSearchParams(window.location.search);
  const conversationParticipantID = urlParams.get("c");

  const {
    data: conversations,
    isLoading: isLoadingConversations,
    reloadData: reloadConversations,
  } = usePerformRequest<PaginatedResponse<ConversationProps[]>>({
    method: Endpoints.GetConversations().method,
    route: Endpoints.GetConversations().route,
  });

  // State for participant conversation
  const [participantConversation, setParticipantConversation] =
    useState<ConversationProps | null>(null);
  const [
    isLoadingParticipantConversation,
    setIsLoadingParticipantConversation,
  ] = useState(false);

  // State for messages and loading
  const [messages, setMessages] = useState<MessageProps[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  // State for last messages
  const [lastMessages, setLastMessages] = useState<
    Record<string, MessageProps | null>
  >({});

  // Effect to fetch conversation with specific participant if "c" parameter exists
  useEffect(() => {
    const fetchParticipantConversation = async () => {
      if (!conversationParticipantID) return;

      setIsLoadingParticipantConversation(true);
      try {
        const endpoint = Endpoints.GetConversationWithParticipant(
          conversationParticipantID
        );

        const response = await PerformRequest<ConversationProps>({
          method: endpoint.method,
          route: endpoint.route,
        });

        if (response.status === 200 && response.data) {
          setParticipantConversation(response.data);
        }
      } catch (error) {
        console.error("Error fetching participant conversation:", error);
      } finally {
        setIsLoadingParticipantConversation(false);
      }
    };

    fetchParticipantConversation();
  }, [conversationParticipantID]);

  // Effect to set selected conversation when participant conversation is loaded
  useEffect(() => {
    if (participantConversation && conversationParticipantID) {
      setSelectedConversation(participantConversation.id);
      // Remove the parameter from URL to clean it up
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete("c");
      window.history.replaceState(
        {},
        document.title,
        newUrl.pathname + newUrl.search
      );
    }
  }, [participantConversation, conversationParticipantID]);

  useEffect(() => {
    if (!selectedConversation) {
      setMessages([]);
      return;
    }
    setIsLoadingMessages(true);
    const unsubscribe = subscribeToMessages(selectedConversation, (msgs) => {
      setMessages(msgs.sort((a, b) => a.createdAt - b.createdAt));
      setIsLoadingMessages(false);
    });
    return () => unsubscribe();
  }, [selectedConversation]);

  useEffect(() => {
    // Subscribe to the last message for each conversation
    const listeners: (() => void)[] = [];
    if (conversations && conversations.data && conversations.data.length > 0) {
      conversations.data.forEach((conversation) => {
        const q = dbQuery(
          dbRef(firebaseDatabase, `messages/${conversation.id}`),
          orderByChild("createdAt"),
          limitToLast(1)
        );
        const handler = onValue(q, (snapshot) => {
          const data = snapshot.val();
          let lastMsg: MessageProps | null = null;
          if (data) {
            const arr = Object.values(data) as MessageProps[];
            lastMsg = arr[0];
          }
          setLastMessages((prev) => ({ ...prev, [conversation.id]: lastMsg }));
        });
        listeners.push(() => dbOff(q, "value", handler));
      });
    }
    return () => {
      listeners.forEach((unsub) => unsub());
    };
  }, [conversations]);

  const filteredConversations = useMemo(() => {
    const conversationsToUse = conversations?.data ?? [];
    return conversationsToUse;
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

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return;
    const message: MessageProps = {
      id: generateRandomString(16),
      message: newMessage.trim(),
      senderID: context?.profile?.conversationID as string,
      createdAt: Date.now(),
    };
    await sendMessage(selectedConversation, message);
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

        <Divider w="100%" />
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
                const isSelected = selectedConversation === conversation.id;
                const hasUnread =
                  !conversation.lastMessage || Math.random() > 0.5; // Mock unread status
                return (
                  <motion.div
                    key={conversation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.07 }}
                  >
                    <UnstyledButton
                      className={`conversation-item${
                        isSelected ? " selected" : ""
                      }`}
                      onClick={() => handleConversationSelect(conversation.id)}
                      style={{ width: "100%", display: "block" }}
                      aria-label={`Open conversation with ${conversation.participantName}`}
                    >
                      <Group align="flex-start" gap="md" wrap="nowrap">
                        <Indicator
                          disabled={!hasUnread}
                          color="red"
                          size={10}
                          offset={3}
                          position="top-end"
                        >
                          <Avatar
                            size="md"
                            radius="xl"
                            color="violet"
                            src={undefined /* TODO: add avatar if available */}
                          >
                            <IconUser size={20} />
                          </Avatar>
                        </Indicator>
                        <Box style={{ flex: 1, minWidth: 0 }}>
                          <Group
                            justify="space-between"
                            align="flex-start"
                            wrap="nowrap"
                          >
                            <Text
                              fw={500}
                              truncate="end"
                              style={{ maxWidth: 140 }}
                            >
                              {conversation.participantName}
                            </Text>
                            <Text
                              size="xs"
                              c="dimmed"
                              style={{ whiteSpace: "nowrap" }}
                            >
                              {conversation.lastMessage?.createdAt
                                ? formatTime(conversation.lastMessage.createdAt)
                                : formatTime(conversation.createdAt)}
                            </Text>
                          </Group>
                          <Text
                            size="sm"
                            c="dimmed"
                            truncate="end"
                            mt={2}
                            style={{ maxWidth: 180 }}
                          >
                            {lastMessages[conversation.id]?.message ||
                              conversation.lastMessage?.message || (
                                <span style={{ color: "#aaa" }}>
                                  No messages yet
                                </span>
                              )}
                          </Text>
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
                  Select a conversation from the sidebar to start chatting.
                </Text>
              </div>
            </Stack>
          </Center>
        </Paper>
      );
    }

    const conversation = filteredConversations.find(
      (c) => c.id === selectedConversation
    );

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
                <div>
                  <Text fw={500} size="lg">
                    {conversation?.participantName}
                  </Text>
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
              {isLoadingMessages ? (
                <Center py="xl">
                  <Loader size="lg" />
                </Center>
              ) : messages.length === 0 ? (
                <Text c="dimmed" ta="center">
                  No messages yet.
                </Text>
              ) : (
                messages.map((msg) => (
                  <Group
                    key={msg.id}
                    align="flex-end"
                    justify={
                      msg.senderID === context?.profile?.conversationID
                        ? "flex-end"
                        : "flex-start"
                    }
                    style={{ width: "100%" }}
                  >
                    <Paper
                      radius="md"
                      p="md"
                      withBorder
                      bg={
                        msg.senderID === context?.profile?.conversationID
                          ? "blue.1"
                          : "gray.0"
                      }
                      style={{
                        maxWidth: 350,
                        minWidth: 60,
                        wordBreak: "break-word",
                      }}
                    >
                      <Text size="sm">{msg.message}</Text>
                      <Text size="xs" c="dimmed" mt={4} ta="right">
                        {formatTime(msg.createdAt)}
                      </Text>
                    </Paper>
                  </Group>
                ))
              )}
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
