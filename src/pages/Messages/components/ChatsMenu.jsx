import React from "react";

import { CgProfile } from "react-icons/cg";

import { EditIcon } from "@/components/utils/Icons/Icons";
import { useSocket } from "@/hooks/useSocket";


const ChatsMenu = ({ onChatSelect, isMediumScreen }) => {
  const { onlineUsers, chats: socketChats } = useSocket();
  const profile_img = false; // Replace with actual profile image URL or state

  const handleChatClick = (chatId) => {
    if (onChatSelect) {
      onChatSelect(chatId);
    }
  };

  // Use Socket.IO chats if available, otherwise fallback to sample data
  const chats =
    socketChats && socketChats.length > 0
      ? socketChats
      : [
          {
            id: "user-deepan-123",
            name: "Deepan",
            lastMessage: "Hey, how are you?",
            unreadCount: 4,
            time: "10:30 AM",
            isOnline: false,
          },
          {
            id: "user-john-456",
            name: "John Doe",
            lastMessage: "Let's meet tomorrow",
            unreadCount: 2,
            time: "9:45 AM",
            isOnline: true,
          },
          {
            id: "user-sarah-789",
            name: "Sarah Wilson",
            lastMessage: "Thanks for the help!",
            unreadCount: 0,
            time: "8:20 AM",
            isOnline: false,
          },
          {
            id: "user-mike-101",
            name: "Mike Johnson",
            lastMessage: "See you later",
            unreadCount: 1,
            time: "Yesterday",
            isOnline: true,
          },
          {
            id: "user-lisa-202",
            name: "Lisa Chen",
            lastMessage: "Project update ready",
            unreadCount: 3,
            time: "Yesterday",
            isOnline: false,
          },
        ];

  return (
    <div
      className={`w-full ${
        isMediumScreen ? "md:w-[50%] lg:w-[50%] xl:w-[40%] md:border-r-2" : ""
      } border-gray-300`}
    >
      <div className="h-[50px] border-b border-gray-300 flex justify-between items-center p-2">
        <h2 className="text-xl font-semibold text-gray-500">All Messages</h2>
        <EditIcon
          onClick={() => {}}
          className="text-3xl text-white bg-[#0000ff] rounded-md p-1 cursor-pointer"
        />
      </div>
      <div
        className="flex-1 overflow-y-auto md:max-h-[550px] xss:h-[80vh]"
        style={{ scrollbarWidth: "none" }}
      >
        {chats.map((chat) => {
          // Check if user is online from socket context or fallback to chat's isOnline property
          const isUserOnline =
            onlineUsers.includes(chat.id) || chat.isOnline || false;

          return (
            <div
              key={chat.id}
              className="flex p-2 items-center cursor-pointer hover:bg-gray-100"
              onClick={() => handleChatClick(chat.id)}
            >
              <div className="relative">
                {profile_img ? (
                  <img
                    alt="profile"
                    className="h-11 cursor-pointer w-12 rounded-full object-cover object-top"
                  />
                ) : (
                  <CgProfile className="w-11 cursor-pointer h-11 rounded-full object-cover object-top text-gray-600" />
                )}
                {/* Online status indicator */}
                {isUserOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div className="ml-2 lg:ml-2 md:ml-2 w-full">
                <div className="text-lg cursor-pointer lg:text-md font-semibold">
                  {chat.name}
                </div>
                <div className="flex justify-between w-full">
                  <div className="text-sm text-gray-500 truncate max-w-[200px]">
                    {chat.lastMessage}
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="text-xs text-gray-400 mb-1">
                      {chat.time}
                    </div>
                    {chat.unreadCount > 0 && (
                      <div className="bg-[#0000ff] text-white px-1.5 text-sm rounded-full min-w-[20px] text-center">
                        {chat.unreadCount}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChatsMenu;
