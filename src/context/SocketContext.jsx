import React, { useContext, useEffect, useState } from "react";

import { io } from "socket.io-client";

import { Context } from "./ContextProvider";
import { SocketContext } from "./SocketContextDef";

export const SocketProvider = ({ children }) => {
  const { user, isAuthenticated } = useContext(Context);
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messages, setMessages] = useState({});
  const [chats, setChats] = useState([]);

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      // Initialize socket connection
      const newSocket = io("https://panel.makemyscholar.com", {
        auth: {
          userId: user.id,
          userName: user.name || "User",
        },
        transports: ["websocket"],
      });

      newSocket.on("connect", () => {
        console.log("Connected to server:", newSocket.id);
      });

      newSocket.on("online-users", (users) => {
        setOnlineUsers(users);
      });

      newSocket.on("user-chats", (userChats) => {
        setChats(userChats);
      });

      newSocket.on("receive-message", (messageData) => {
        const { chatId, message } = messageData;
        setMessages((prev) => ({
          ...prev,
          [chatId]: [...(prev[chatId] || []), message],
        }));

        // Update last message in chats list
        setChats((prev) =>
          prev.map((chat) =>
            chat.id === chatId
              ? {
                  ...chat,
                  lastMessage: message.content,
                  lastMessageTime: message.timestamp,
                }
              : chat
          )
        );
      });

      newSocket.on("message-delivered", (data) => {
        const { messageId, chatId } = data;
        setMessages((prev) => ({
          ...prev,
          [chatId]:
            prev[chatId]?.map((msg) =>
              msg.id === messageId ? { ...msg, status: "delivered" } : msg
            ) || [],
        }));
      });

      newSocket.on("message-read", (data) => {
        const { messageId, chatId } = data;
        setMessages((prev) => ({
          ...prev,
          [chatId]:
            prev[chatId]?.map((msg) =>
              msg.id === messageId ? { ...msg, status: "read" } : msg
            ) || [],
        }));
      });

      newSocket.on("typing-start", (data) => {
        const { chatId, userId } = data;
        // Handle typing indicator
        console.log(`User ${userId} started typing in chat ${chatId}`);
      });

      newSocket.on("typing-stop", (data) => {
        const { chatId, userId } = data;
        // Handle typing indicator
        console.log(`User ${userId} stopped typing in chat ${chatId}`);
      });

      newSocket.on("disconnect", () => {
        console.log("Disconnected from server");
      });

      setSocket(newSocket);

      return () => {
        newSocket.close();
      };
    }
  }, [isAuthenticated, user]);

  const sendMessage = (chatId, content, messageType = "text") => {
    if (socket && chatId && content.trim()) {
      const messageData = {
        chatId,
        content: content.trim(),
        type: messageType,
        timestamp: new Date().toISOString(),
      };

      socket.emit("send-message", messageData);

      // Optimistically add message to local state
      const tempMessage = {
        id: `temp-${Date.now()}`,
        ...messageData,
        senderId: user.id,
        senderName: user.name,
        status: "sending",
      };

      setMessages((prev) => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), tempMessage],
      }));

      return tempMessage.id;
    }
  };

  const markAsRead = (chatId, messageId) => {
    if (socket) {
      socket.emit("mark-as-read", { chatId, messageId });
    }
  };

  const startTyping = (chatId) => {
    if (socket) {
      socket.emit("typing-start", { chatId });
    }
  };

  const stopTyping = (chatId) => {
    if (socket) {
      socket.emit("typing-stop", { chatId });
    }
  };

  const joinChat = (chatId) => {
    if (socket) {
      socket.emit("join-chat", { chatId });
    }
  };

  const leaveChat = (chatId) => {
    if (socket) {
      socket.emit("leave-chat", { chatId });
    }
  };

  const value = {
    socket,
    onlineUsers,
    messages,
    chats,
    sendMessage,
    markAsRead,
    startTyping,
    stopTyping,
    joinChat,
    leaveChat,
    setMessages,
    setChats,
  };

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export default SocketProvider;
