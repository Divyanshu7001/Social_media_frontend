import React, { useContext } from "react";

import { toast } from "react-hot-toast";
import { CgProfile } from "react-icons/cg";
import { useNavigate } from "react-router-dom";

import api from "@/components/api/api.js";
import { ConnectionDeleteIcon } from "@/components/utils/Icons/Icons";
import { Context } from "@/context/ContextProvider.jsx";


const Followers = ({ setIsDataFetched, followers }) => {
  const navigate = useNavigate();
  const { user } = useContext(Context);

  // Helper function to handle profile navigation
  const handleProfileNavigation = (userId) => {
    // Convert both to strings for comparison to handle type mismatch
    if (String(user.id) === String(userId)) {
      navigate("/profileView");
    } else {
      navigate(`/profile/${userId}`);
    }
  };

  const handleRemoveFollower = async (unfollowerId) => {
    console.log("Id to be Unfollowed: ", unfollowerId);
    try {
      await api
        .post(
          `/unfollow`,
          {
            logged_id: unfollowerId,
            follow_id: user.id,
          },
          {
            headers: {
              withCredentials: true,
              "Content-Type": "application/json",
            },
          }
        )
        .then((res) => {
          console.log(res.data);
          toast.success("Succesfully Removed Follower");
          setIsDataFetched(true);
        });
    } catch (error) {
      console.log(error);
      toast.error("Error while Removing Follower");
    }
  };

  return (
    <div className="h-fit">
      {followers?.length > 0 ? (
        followers.map((follower) => (
          <div
            key={follower.id}
            className="xss:w-[90%] xs:w-[80%] lg:w-[60%] mx-auto mt-3 flex justify-between items-center"
          >
            <div className="flex gap-3 items-center ml-3">
              <div className="xss:w-10 xss:h-12 sm:w-12 sm:h-14">
                {follower.image ? (
                  <img
                    src={`${follower.image}`}
                    onClick={() => handleProfileNavigation(follower.id)}
                    alt="Avatar"
                    className="h-full w-full object-cover rounded-full cursor-pointer"
                  />
                ) : (
                  <CgProfile
                    onClick={() => handleProfileNavigation(follower.id)}
                    className="xss:w-10 xss:h-12 sm:w-12 sm:h-14 cursor-pointer"
                  />
                )}
              </div>
              <p
                className="text-[#000] justify-start sm:text-xl font-semibold cursor-pointer"
                onClick={() => handleProfileNavigation(follower.id)}
              >
                {follower.name}
              </p>
            </div>
            <ConnectionDeleteIcon
              onClick={() => handleRemoveFollower(follower.id)}
            />
          </div>
        ))
      ) : (
        <p className="text-center text-lg font-semibold mt-5">
          No Followers Found
        </p>
      )}
    </div>
  );
};

export default Followers;
