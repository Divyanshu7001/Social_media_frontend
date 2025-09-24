import React, { useContext, useEffect, useState } from "react";

import { useMediaQuery } from "@react-hook/media-query";
import { FaRegBookmark } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdOutlineMessage, MdOutlinePeopleAlt } from "react-icons/md";
import { RiHome2Line } from "react-icons/ri";
import { TbMessageSearch } from "react-icons/tb";
import { useNavigate, useParams } from "react-router-dom";

import api from "@/components/api/api";
import Navbar from "@/components/layout/Navbar";
import { Context } from "@/context/ContextProvider.jsx";
import { useSocket } from "@/hooks/useSocket";

import SidebarLinks from "../../components/layout/SidebarLinks";

import ChatsMenu from "./components/ChatsMenu";
import SingleChatInterface from "./components/SingleChatInterface";

const Messages = () => {
  const { user } = useContext(Context);
  const { messages, onlineUsers, sendMessage, joinChat } = useSocket();
  const navigate = useNavigate();
  const { chatId } = useParams();

  // !isAuthenticated && navigate("/");

  const isMediumScreen = useMediaQuery("(min-width: 768px)");

  const [suggestedFollowers, setSuggestedFollowers] = useState([]);
  const [isDatafetched, setIsDataFetched] = useState(true);

  // Chat is selected if chatId exists in URL params
  const chatSelected = !!chatId;

  // Handle chat selection - always navigate to URL with chatId
  const handleChatSelect = (selectedChatId) => {
    navigate(`/messages/${selectedChatId}`);
  };

  // Handle back to chats list (only for smaller screens)
  const handleBackToChats = () => {
    navigate("/messages");
  };

  const handleSuggestedFollowers = async (newData) => {
    if (suggestedFollowers.length > 0) {
      const updatedSuggestions = [...suggestedFollowers],
        includedNames = [];
      suggestedFollowers.forEach((suggestion) => {
        includedNames.push(suggestion.name);
      });
      newData.forEach((newSuggestion) => {
        if (!includedNames.includes(newSuggestion.name)) {
          updatedSuggestions.push(newSuggestion);
        }
      });
      setSuggestedFollowers(updatedSuggestions);
    } else {
      setSuggestedFollowers(...suggestedFollowers, newData);
    }
  };
  const fetchFollowingData = async () => {
    try {
      await api
        .post(
          "/connection",
          {
            follow_id: user?.id,
            type: "follow",
          },
          {
            headers: {
              withCredentials: true,
              "Content-Type": "application/json",
            },
          }
        )
        .then((res) => {
          //console.log("Following Data in response: ", res.data.suggestion);

          handleSuggestedFollowers(
            res.data.suggestion.length > 0 ? res.data.suggestion : []
          );

          setIsDataFetched(false);
        });
    } catch (error) {
      console.log("Error fetching the Following Data: ", error);
    }
  };
  const fetchFollowersData = async () => {
    try {
      await api
        .post(
          "/connection",
          {
            follow_id: user?.id,
            type: "followers",
          },
          {
            headers: {
              withCredentials: true,
              "Content-Type": "application/json",
            },
          }
        )
        .then((res) => {
          //console.log(res.data);

          handleSuggestedFollowers(
            res.data.suggestion.length > 0 ? res.data.suggestion : []
          );
          setIsDataFetched(false);
        });
    } catch (error) {
      console.log("Error fetching the Followers Data: ", error);
    }
  };

  useEffect(() => {
    if (!isDatafetched) return;
    fetchFollowingData();
    fetchFollowersData();
  }, [isDatafetched]);

  // console.log("Followers Data: ", followers);
  // console.log("Following Data: ", following);
  //console.log("Suggestions Data Global: ", suggestedFollowers);
  // console.log("profile Data: ", profileData);

  return (
    <div>
      <Navbar />

      <div className="w-full mx-auto flex justify-end">
        <div className="w-full flex xss:flex-col lg:flex-row">
          {isMediumScreen && <SidebarLinks homepage={false} />}

          <div className="md:mt-10 md:mb-6 mx-auto lg:-ml-2 xss:h-auto lg:h-fit xss:w-11/12 lg:w-[68%] md:w-11/12 xl:w-[68%] sm:min-h-[30vh] lg:min-h-[50vh] border-[2px] border-gray-300 flex flex-row xss:my-3 md:my-0 lg:my-10 ">
            {/* For medium+ screens: Always show ChatsMenu */}
            {/* For smaller screens: Show ChatsMenu only if no chat is selected */}
            {(isMediumScreen || !chatSelected) && (
              <ChatsMenu
                onChatSelect={handleChatSelect}
                isMediumScreen={isMediumScreen}
              />
            )}

            {/* For medium+ screens: Show placeholder when no chat selected */}
            {isMediumScreen && !chatSelected && (
              <div className="flex items-center justify-center h-full w-full md:mt-0 lg:mt-32">
                <div className="flex flex-col items-center">
                  <TbMessageSearch className="text-9xl text-gray-700 font-semibold" />
                  <h1 className="text-xl text-gray-400 font-semibold">
                    Select a chat to start messaging
                  </h1>
                  <button className="mt-2 px-6 py-2 bg-[#0000ff] text-white rounded-md text-lg font-semibold">
                    Start Chat
                  </button>
                </div>
              </div>
            )}

            {/* Show SingleChatInterface when chat is selected */}
            {chatSelected && (
              <SingleChatInterface
                chatId={chatId}
                onBackToChats={handleBackToChats}
                isMediumScreen={isMediumScreen}
              />
            )}
          </div>
          {!isMediumScreen && (
            <>
              <div className="flex justify-between px-3 py-2 border-t border-gray-300 w-full">
                <div className="flex flex-col items-center">
                  <RiHome2Line className="text-gray-700" size={25} />
                  <p className="text-lg font-semibold">Home</p>
                </div>
                <div className="flex flex-col items-center">
                  <MdOutlinePeopleAlt className="text-gray-700" size={25} />
                  <p className="text-lg font-semibold">Connections</p>
                </div>
                <div className="flex flex-col items-center">
                  <MdOutlineMessage className="text-gray-700" size={25} />
                  <p className="text-lg font-semibold">Messages</p>
                </div>
                <div className="flex flex-col items-center">
                  <IoMdNotificationsOutline
                    className="text-gray-700"
                    size={27}
                  />
                  <p className="text-lg font-semibold">Notifications</p>
                </div>
                <div className="flex flex-col items-center">
                  <FaRegBookmark className="text-gray-700" size={22} />
                  <p className="text-lg font-semibold">Saved</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default Messages;
