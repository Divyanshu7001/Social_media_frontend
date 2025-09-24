import React, { useEffect, useState } from "react";

import MoreVertIcon from "@mui/icons-material/MoreVert";
import { CgAttachment, CgProfile } from "react-icons/cg";
import { IoArrowBack } from "react-icons/io5";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { TbSend2 } from "react-icons/tb";

import { useSocket } from "@/hooks/useSocket";

const SingleChatInterface = ({ chatId, onBackToChats, isMediumScreen }) => {
  const { messages, sendMessage, joinChat, onlineUsers } = useSocket();
  const [newMessage, setNewMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  const profile_img = false; // Replace with actual profile image URL or state

  // Join chat when component mounts or chatId changes
  useEffect(() => {
    if (chatId) {
      joinChat(chatId);
    }
  }, [chatId, joinChat]);

  // Update chat messages when messages change
  useEffect(() => {
    // Filter messages for current chat
    const filteredMessages = messages.filter((msg) => msg.chatId === chatId);
    setChatMessages(filteredMessages);
  }, [messages, chatId]);

  // Handle sending message
  const handleSendMessage = () => {
    if (newMessage.trim() && chatId) {
      sendMessage(chatId, newMessage);
      setNewMessage("");
    }
  };

  // Handle enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Check if user is online
  const isUserOnline = onlineUsers.includes(chatId);
  return (
    <div className="message-menu flex flex-col bg-gray-50 w-full md:max-h-[600px] xss:h-[85vh]">
      {/* Chat Header */}
      <div className="w-full h-[50px] bg-white border-b border-gray-200 flex justify-between items-center px-4 shadow-sm">
        <div className="flex items-center">
          {/* Back button for smaller screens */}
          {!isMediumScreen && (
            <IoArrowBack
              className="w-6 h-6 cursor-pointer text-gray-600 mr-3 hover:text-gray-800"
              onClick={onBackToChats}
            />
          )}
          {profile_img ? (
            <img
              //src={profile_img}
              alt="profile"
              //onClick={() => navigate(`/profile/${post.articleUserId}`)}
              className="h-10 w-10 cursor-pointer rounded-full object-cover"
            />
          ) : (
            <div className="relative">
              <CgProfile
                //onClick={() => navigate(`/profile/${post.articleUserId}`)}
                className="w-10 h-10 cursor-pointer text-gray-600"
              />
              {/* Online status indicator */}
              {isUserOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
          )}
          <div className="ml-3">
            <div
              //onClick={() => navigate(`/profile/${post.articleUserId}`)}
              className="text-base font-semibold text-gray-800 cursor-pointer hover:text-blue-600"
            >
              Chat User {/* Replace with actual user name */}
            </div>
            <div className="text-xs text-green-500">
              {isUserOnline ? "Online" : "Offline"}
            </div>
          </div>
        </div>
        <MoreVertIcon
          className="cursor-pointer text-gray-600 hover:text-gray-800"
          onClick={() => {}}
        />
      </div>

      {/* Messages Area */}
      <div
        className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Display real messages from Socket.IO or sample messages */}
        {chatMessages.length > 0 ? (
          chatMessages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.senderId === "current-user-id"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md rounded-lg shadow-sm p-3 ${
                  message.senderId === "current-user-id"
                    ? "bg-[#0000ff] text-white"
                    : "bg-white text-gray-800"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <span
                  className={`text-xs mt-1 block ${
                    message.senderId === "current-user-id"
                      ? "text-blue-100"
                      : "text-gray-500"
                  }`}
                >
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))
        ) : (
          // Sample messages for demonstration
          <>
            <div className="flex justify-start">
              <div className="max-w-xs lg:max-w-md bg-white rounded-lg shadow-sm p-3">
                <p className="text-sm text-gray-800">Hey! How are you doing?</p>
                <span className="text-xs text-gray-500 mt-1 block">
                  10:30 AM
                </span>
              </div>
            </div>

            <div className="flex justify-end">
              <div className="max-w-xs lg:max-w-md bg-[#0000ff] text-white rounded-lg shadow-sm p-3">
                <p className="text-sm">
                  I&apos;m doing great! Thanks for asking. How about you?
                </p>
                <span className="text-xs text-blue-100 mt-1 block">
                  10:32 AM
                </span>
              </div>
            </div>

            <div className="flex justify-start">
              <div className="max-w-xs lg:max-w-md bg-white rounded-lg shadow-sm p-3">
                <p className="text-sm text-gray-800">
                  That&apos;s awesome! I&apos;m working on some new features for
                  our platform.
                </p>
                <span className="text-xs text-gray-500 mt-1 block">
                  10:35 AM
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Message Input Area */}
      <div className="bg-white border-t border-gray-200 p-1.5 h-[45px]">
        <div className="flex items-center space-x-3">
          <MdOutlineEmojiEmotions className="text-2xl text-gray-500 cursor-pointer hover:text-gray-700" />
          <CgAttachment className="text-2xl text-gray-500 cursor-pointer hover:text-gray-700" />
          <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-500 outline-none"
              placeholder="Type a message..."
            />
          </div>
          <TbSend2
            onClick={handleSendMessage}
            className="text-2xl text-white bg-[#0000ff] hover:bg-blue-600 rounded-full p-2 w-10 h-10 cursor-pointer transition-colors duration-200"
          />
        </div>
      </div>
    </div>
  );
};

export default SingleChatInterface;
