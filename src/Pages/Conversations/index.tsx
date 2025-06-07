import React, { useContext, useEffect, useRef, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  ActionIcon,
  Avatar,
  Group,
  Loader,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconMessage,
  IconSend,
  IconUser,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { AnimatePresence, motion } from "framer-motion";
import { Colors, HttpSuccessCodesObj, ProfileTypesList } from "../../Lib/data";
import { Endpoints } from "../../Lib/endpoints";
import { NonPaginatedResponse } from "../../Lib/responses";
import {
  ConversationProps,
  EntityProps,
  ProfileTypeProps,
} from "../../Lib/types";
import { PerformRequest, usePerformRequest } from "../../Lib/usePerformRequest";
import { AppContext } from "../Dashboard";
import "./styles.scss";
import {
  CreateNewConversation,
  DefaultErrorNotification,
  getEllipsisFromString,
  GetEntityProfile,
} from "../../Lib/methods";
import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  push,
  set,
  onValue,
  off,
  serverTimestamp,
  query,
  orderByChild,
} from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  // Add your Firebase config here
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  databaseURL: process.env.REACT_APP_FIREBASE_DATABASE_URL,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: number;
  conversationId: string;
}

const Conversations: React.FC = () => {
  const { search } = window.location;
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const initialEntityID = params.get("c");
  const initialConversationType = params.get("t");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<
    string | null
  >(initialEntityID);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const {
    data: conversations,
    isLoading: isLoadingConversations,
    reloadData: reloadConversations,
  } = usePerformRequest<NonPaginatedResponse<ConversationProps[]>>({
    route: Endpoints.GetConversations().route,
    method: Endpoints.GetConversations().method,
  });

  const {
    data: conversationProfiles,
    isLoading: isLoadingConversationProfiles,
    reloadData: reloadConversationProfiles,
  } = usePerformRequest<NonPaginatedResponse<EntityProps[]>>({
    route: Endpoints.GetConversationProfiles().route,
    method: Endpoints.GetConversationProfiles().method,
  });

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [lastMessages, setLastMessages] = useState<{ [key: string]: string }>(
    {}
  );

  async function getEntityProfile(entityID: string) {
    const r = await GetEntityProfile(
      entityID,
      initialConversationType as ProfileTypeProps
    );
    if (r && r.status === HttpSuccessCodesObj.Success) {
      setCurrentRecipient(r.data.data);
    }
  }

  useEffect(() => {
    if (
      initialEntityID &&
      initialEntityID.length > 3 &&
      initialConversationType &&
      initialConversationType.length > 3
    ) {
      if (
        !ProfileTypesList.includes(initialConversationType as ProfileTypeProps)
      ) {
        navigate(-1);
      }
      if (conversations && conversations.data) {
        // CHECK IF THE CONVERSATION EXISTS
        const conversation = conversations.data.find(
          (conversation: ConversationProps) =>
            conversation?.entities?.entityID === initialEntityID &&
            conversation?.entities?.entityType === initialConversationType
        );
        if (conversation) {
          setSelectedConversation(conversation.id);
        } else {
          // DAP UP A BLANK CONVERSATION
          getEntityProfile(initialEntityID as string);
        }
      }
    }
  }, [conversations]);

  useEffect(() => {
    if (selectedConversation && selectedConversation.length > 4) {
      const c = conversations?.data?.find(
        (cc) => cc.id === selectedConversation
      );
      const conversationProfile = conversationProfiles?.data?.find(
        (cp: EntityProps) => cp.id === c?.entities?.entityID
      );
      console.log({ conversationProfile, selectedConversation });
      if (conversationProfile) {
        setCurrentRecipient(conversationProfile);
      }
    }
  }, [selectedConversation]);
  // Mock messages for now - replace with actual API call
  const [messages, setMessages] = useState<Message[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const [currentRecipient, setCurrentRecipient] = useState<EntityProps>();
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  // Subscribe to messages when conversation is selected
  useEffect(() => {
    if (!selectedConversation) return;

    setIsLoadingMessages(true);
    const messagesRef = ref(
      db,
      `conversations/${selectedConversation}/messages`
    );
    const messagesQuery = query(messagesRef, orderByChild("timestamp"));

    const unsubscribe = onValue(messagesQuery, (snapshot) => {
      const messagesData = snapshot.val();
      if (messagesData) {
        const newMessages = Object.entries(messagesData).map(
          ([id, data]: [string, any]) => ({
            id,
            ...data,
          })
        ) as Message[];
        setMessages(newMessages);

        // Update last message for this conversation
        if (newMessages.length > 0) {
          const lastMessage = newMessages[newMessages.length - 1];
          setLastMessages((prev) => ({
            ...prev,
            [selectedConversation]: lastMessage.content,
          }));
        }
      } else {
        setMessages([]);
      }
      setIsLoadingMessages(false);
    });

    return () => {
      off(messagesRef);
      setIsLoadingMessages(false);
    };
  }, [selectedConversation]);

  const [isSendingMessage, setSendingMessage] = useState(false);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return;

    // Check if conversation exists in the list
    const conversationExists = conversations?.data?.some(
      (conv) => conv.id === selectedConversation
    );

    if (!conversationExists) {
      // CREATE A NEW CONVERSATION
      setSendingMessage(true);
      const r = await PerformRequest<NonPaginatedResponse<ConversationProps>>({
        method: Endpoints.GetSendMessage().method,
        route: Endpoints.GetSendMessage().route,
        data: {
          message: newMessage.trim(),
          isNewConversation: true,
          entityID: currentRecipient?.id,
          entityType: initialConversationType as ProfileTypeProps,
        },
        callback: () => {
          setSendingMessage(false);
        },
      });
      setSendingMessage(false);
      if (r) {
        if (r.status === HttpSuccessCodesObj.Created) {
          const { id: conversationID } = r?.data?.data;

          // Now send the message to Firebase with the new conversation ID
          try {
            const messagesRef = ref(
              db,
              `conversations/${conversationID}/messages`
            );
            const newMessageRef = push(messagesRef);

            await set(newMessageRef, {
              content: newMessage.trim(),
              senderId: context?.profile?.id || "anonymous",
              timestamp: Date.now(),
              conversationId: conversationID,
            });

            setNewMessage("");
            const url = new URL(window.location.href);
            url.searchParams.delete("c");
            url.searchParams.delete("t");
            window.history.replaceState({}, "", url.toString());
            window.location.reload();
          } catch (error) {
            console.error("Error sending message to Firebase:", error);
            DefaultErrorNotification("Failed to send message", "Error");
          }
        }
      } else {
        DefaultErrorNotification("Failed to create conversation", "Error");
      }
      return;
    } else {
      // CONVERSATION EXISTS, SEND MESSAGE NORMALLY
      setSendingMessage(true);
      const recipient = currentRecipient?.id
        ? currentRecipient?.id
        : conversations?.data?.find((cc) => cc.id === selectedConversation)
            ?.entities?.entityID;
      const entityType =
        initialConversationType && initialConversationType.length > 3
          ? initialConversationType
          : conversations?.data?.find((cc) => cc.id === selectedConversation)
              ?.entities?.entityType;
      const r = await PerformRequest<NonPaginatedResponse<ConversationProps>>({
        method: Endpoints.GetSendMessage().method,
        route: Endpoints.GetSendMessage().route,
        data: {
          conversationID: selectedConversation,
          message: newMessage.trim(),
          isNewConversation: false,
          entityID: recipient,
          entityType,
        },
        callback: () => {
          setSendingMessage(false);
        },
      });
      setSendingMessage(false);
      if (r) {
        if (r.status === HttpSuccessCodesObj.Created) {
          reloadConversations();
          const { id: conversationID } = r?.data?.data;

          // Now send the message to Firebase with the new conversation ID
          try {
            const messagesRef = ref(
              db,
              `conversations/${conversationID}/messages`
            );
            const newMessageRef = push(messagesRef);

            await set(newMessageRef, {
              content: newMessage.trim(),
              senderId: context?.profile?.id || "anonymous",
              timestamp: Date.now(),
              conversationId: conversationID,
            });

            setNewMessage("");
          } catch (error) {
            console.error("Error sending message to Firebase:", error);
            DefaultErrorNotification("Failed to send message", "Error");
          }
        }
      } else {
        DefaultErrorNotification("Failed to create conversation", "Error");
      }
    }

    // If conversation exists, send message normally
    try {
      const messagesRef = ref(
        db,
        `conversations/${selectedConversation}/messages`
      );
      const newMessageRef = push(messagesRef);

      await set(newMessageRef, {
        content: newMessage.trim(),
        senderId: context?.profile?.id || "anonymous",
        timestamp: Date.now(),
        conversationId: selectedConversation,
      });

      setNewMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      DefaultErrorNotification("Failed to send message", "Error");
    }
  };

  const getEntityName = (entityID?: string) => {
    if (!entityID) return "";
    const entity = conversationProfiles?.data?.find((cp) => cp.id === entityID);
    return entity?.name || "";
  };

  const isMessageSent = (message: Message) => {
    return message.senderId === context?.profile?.id;
  };

  if (isLoadingConversations) {
    return (
      <div className="conversations-container">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Loader size="lg" color={Colors.BluePrimary} />
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="conversations-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className={`conversations-sidebar ${
          isMobileSidebarOpen ? "active" : ""
        } ${isSidebarCollapsed ? "collapsed" : ""}`}
        initial={{ x: -320 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="sidebar-header">
          <div className="header-content">
            {!isSidebarCollapsed && (
              <>
                <Text className="title">Messages</Text>
                <Text className="subtitle">Your conversations</Text>
              </>
            )}
          </div>
          <ActionIcon
            className="collapse-button"
            variant="subtle"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          >
            {isSidebarCollapsed ? (
              <IconChevronRight size={20} />
            ) : (
              <IconChevronLeft size={20} />
            )}
          </ActionIcon>
        </div>
        <div className="conversations-list">
          {conversations?.data?.map((conversation: ConversationProps) => (
            <motion.div
              key={conversation.id}
              className={`conversation-item ${
                selectedConversation === conversation.id ? "active" : ""
              }`}
              onClick={() => {
                // CLEAR SEARCH IN URL
                const url = new URL(window.location.href);
                url.searchParams.delete("c");
                url.searchParams.delete("t");
                window.history.replaceState({}, "", url.toString());
                setSelectedConversation(conversation.id);
                setIsMobileSidebarOpen(false);
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="conversation-header">
                <Group gap="sm">
                  <Avatar color={Colors.BluePrimary} radius="xl">
                    <IconUser size={20} />
                  </Avatar>
                  {!isSidebarCollapsed && (
                    <Text className="name" fw={500} fz="sm">
                      {getEntityName(conversation.entities.entityID)}
                    </Text>
                  )}
                </Group>
                {!isSidebarCollapsed && (
                  <Text className="time" size="xs" c="dimmed">
                    {dayjs(conversation.createdAt).format("MMM D, h:mm A")}
                  </Text>
                )}
              </div>
              {!isSidebarCollapsed && (
                <Text className="last-message" size="sm" c="dimmed">
                  {getEllipsisFromString(
                    lastMessages[conversation.id] ?? "",
                    37
                  )}
                </Text>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="chat-container">
        {selectedConversation ? (
          <>
            <motion.div
              className="chat-header"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ActionIcon
                className="mobile-back"
                variant="subtle"
                onClick={() => setIsMobileSidebarOpen(true)}
              >
                <IconArrowLeft size={20} />
              </ActionIcon>
              <div className="chat-info">
                <Group gap="sm">
                  <Avatar color={Colors.BluePrimary} radius="xl">
                    <IconUser size={20} />
                  </Avatar>
                  <div>
                    {currentRecipient ? (
                      <Text fw={600} fz={18}>
                        {currentRecipient?.name}
                      </Text>
                    ) : (
                      <Loader size={14} />
                    )}
                    <Text size="sm" c="dimmed">
                      Online
                    </Text>
                  </div>
                </Group>
              </div>
            </motion.div>

            <div className="messages-container">
              {isLoadingMessages ? (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <Loader size="md" color={Colors.BluePrimary} />
                </div>
              ) : (
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      className={`message ${
                        isMessageSent(message) ? "sent" : "received"
                      }`}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="message-content">{message.content}</div>
                      <div className="message-time">
                        {dayjs(message.timestamp).format("h:mm A")}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
              <div ref={messagesEndRef} />
            </div>

            <motion.div
              className="message-input"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="input-container">
                <TextInput
                  className="text-input"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyUp={(e: React.KeyboardEvent) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  radius="xl"
                  size="md"
                  disabled={isSendingMessage}
                  autoComplete="off"
                  spellCheck={false}
                  autoCorrect="off"
                />
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ActionIcon
                    className="send-button"
                    color={Colors.BluePrimary}
                    variant="filled"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || isSendingMessage}
                    loading={isSendingMessage}
                  >
                    {!isSendingMessage && <IconSend size={18} />}
                  </ActionIcon>
                </motion.div>
              </div>
            </motion.div>
          </>
        ) : (
          <motion.div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Stack align="center" gap="md">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                <IconMessage size={48} color={Colors.BluePrimary} />
              </motion.div>
              <Text fw={500} fz={20} c="dimmed">
                Select a conversation to start chatting
              </Text>
            </Stack>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Conversations;
