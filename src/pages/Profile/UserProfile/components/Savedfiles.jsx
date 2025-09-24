/* eslint-disable no-unused-expressions */
import React, { useContext, useState } from "react";

import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";
import {
  faHeart as solidHeart,
  faBookmark as solidBookmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toast } from "react-hot-toast";
import { CgProfile } from "react-icons/cg";
import { Link, useNavigate } from "react-router-dom";

import openmojishare from "@/assets/img/openmojishare.png";
import weuieyesonfilled from "@/assets/img/weuieyesonfilled.png";
import api from "@/components/api/api";
import Loader from "@/components/layout/Loader";
import { Context } from "@/context/ContextProvider.jsx";

const Savedfiles = () => {
  const [expandDescription, setExpandDescription] = useState(false);
  const navigate = useNavigate();

  const { user, savedFiles, setSavedFiles } = useContext(Context);

  if (!savedFiles) {
    return <Loader />;
  }

  // Helper function to handle profile navigation
  const handleProfileNavigation = (userId) => {
    // Convert both to strings for comparison to handle type mismatch
    if (String(user.id) === String(userId)) {
      navigate("/profileView");
    } else {
      navigate(`/profile/${userId}`);
    }
  };

  const handleLike = async (action, post_id, postType) => {
    try {
      const data = new FormData();
      data.append("user_id", user.id);
      postType === "post"
        ? data.append("post_id", post_id)
        : data.append("article_id", post_id);
      data.append("type", postType);
      console.log("data: ", data);
      const response = await api.post(action, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 201) {
        toast.success(response.data.message, {
          position: "top-right",
        });
        refreshData(postType);
      }
      // window.location.reload();
    } catch (err) {
      console.log(err);
      if (err.code === "ERR_BAD_REQUEST") {
        if (err.response.data.message) {
          toast.error(err.response.data.message, {
            position: "top-right",
          });
        } else {
          toast.error(err.response.data.error, {
            position: "top-right",
          });
        }
      }
    }
  };

  const handleRemoveSaved = async (action, post_id, type) => {
    try {
      const data = new FormData();
      data.append("user_id", user.id);
      type === "post"
        ? data.append("post_id", post_id)
        : data.append("article_id", post_id);
      data.append("type", type);
      const response = await api.post(action, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      //dataFetch(true);
      //console.log(response);
      if (response.status === 201) {
        toast.success(response.data.message, {
          position: "top-right",
        });
        type === "post" ? refreshData("post") : refreshData("articles");
      } else if (response.status === 200) {
        toast.success(response.data.message, {
          position: "top-right",
        });
        type === "post" ? refreshData("post") : refreshData("articles");
      }
      // window.location.reload()
    } catch (error) {
      if (error.code === "ERR_BAD_REQUEST") {
        if (error.response.data.message) {
          toast.error(error.response.data.message, {
            position: "top-right",
          });
        } else {
          toast.error(error.response.data.error, {
            position: "top-right",
          });
        }
      }
      console.log(error);
    }
  };

  const refreshData = async (typeToUpdate) => {
    try {
      await api
        .post(
          `fetchProfile`,
          { user_id: user.id },
          {
            withCredentials: true,
            headers: { "Content-Type": "application/json" },
          }
        )
        .then((res) => {
          typeToUpdate === "post"
            ? setSavedFiles({
                posts: res.data.saved_data.posts || [],
                articles: savedFiles.articles,
              })
            : setSavedFiles({
                posts: savedFiles.posts,
                articles: res.data.saved_data.articles || [],
              });
        });
    } catch (error) {
      console.error(`Error while refreshing data: `, error);
      toast.error(`Error while refreshing data: `, error);
    }
  };

  return (
    <>
      {savedFiles?.posts?.map((post, i) => (
        <div
          key={post.postid || i}
          className="sm:p-3 xss:p-3 border-2 border-gray-300 rounded-lg mb-2"
        >
          {/* Debug: Uncomment next line to see post data structure */}
          {/* {console.log("Saved Post Data:", post)} */}
          {/* Content for Saved Files */}
          <div className="flex sm:space-x-3 md:space-x-3 xss:space-x-2 mx-auto xs:border-b-2 pb-2 border-gray-400 border-opacity-35">
            <div className="xss:w-2/6 xs:w-2/6 h-auto md:w-2/6 xl:w-2/6">
              <img
                src={post.image}
                alt="Notebook"
                className="w-full h-52 xl:object-cover"
              />
            </div>
            <div className="flex flex-col space-y-1">
              <h4 className="sm:text-xl xss:text-md xss:font-bold sm:font-bold">
                {post.title}
              </h4>
              <p className="sm:text-lg xss:text-md text-gray-600">
                By{" "}
                <span
                  className="cursor-pointer hover:text-blue-600 transition-colors"
                  onClick={() =>
                    handleProfileNavigation(
                      post.PostUserId || post.postUserId || post.user_id
                    )
                  }
                >
                  {post.PostUsername}
                </span>
              </p>
            </div>
          </div>
          <p className="xss:block xs:hidden xss:text-sm sm:text-lg xss:pb-1 text-gray-600 border-b-2 border-gray-300">
            {post.abstract}
          </p>
          <div className="flex justify-between my-1 items-center sm:mx-9">
            <div className="flex items-center space-x-2">
              <FontAwesomeIcon
                onClick={() =>
                  handleLike(
                    post.am_i_liked ? "unlike" : "like",
                    post.postid,
                    "post"
                  )
                }
                icon={post.am_i_liked ? solidHeart : regularHeart}
                className="text-red-600 cursor-pointer text-xl"
              />
              <span className="lg:text-lg xss:text-base">
                {post.likeCount} {post.am_i_liked ? "likes" : "like"}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <img
                src={weuieyesonfilled}
                alt="Views"
                className="sm:w-7 sm:h-7 xss:w-5 xss:h-5"
              />
              <span className="text-lg xss:text-base">
                {post.viewsCount == null ? 0 : post.viewsCount} Views
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <img
                src={openmojishare}
                alt="Share"
                className="sm:w-7 sm:h-7 xss:h-6 xss:w-6"
              />
              <span className="text-lg xss:text-base">Share</span>
            </div>
            <div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() =>
                handleRemoveSaved("deleteSave", post.postid, "post")
              }
            >
              <FontAwesomeIcon icon={solidBookmark} className="text-gray-600" />
              <span>Saved</span>
            </div>
          </div>
        </div>
      ))}
      {savedFiles?.articles?.map((post, i) => (
        <div
          key={post.articleId || i}
          className="sm:p-3 xss:p-3 border-2 border-gray-300 rounded-lg mb-2"
        >
          {/* Content for Saved Files */}
          <div className="flex sm:space-x-3 md:space-x-3 xss:space-x-2 mx-auto border-b-2 border-gray-400 border-opacity-35">
            <div className="flex flex-col space-y-1 sm:px-2 mb-2 w-full ">
              <Link to={`/ArticleDetails/${post.articleId}`}>
                <h4 className="sm:text-xl xss:text-lg xss:font-bold sm:font-bold cursor-pointer hover:text-blue-600 transition-colors">
                  {post.title}
                </h4>
              </Link>
              <div className="flex md:px-1 py-2 items-center">
                {post.profile_img ? (
                  <img
                    src={post.profile_img}
                    alt="profile"
                    onClick={() => handleProfileNavigation(post.articleUserId)}
                    className="h-16 cursor-pointer w-16 rounded-full object-cover object-top"
                  />
                ) : (
                  <CgProfile
                    onClick={() => handleProfileNavigation(post.articleUserId)}
                    className="w-16 cursor-pointer h-16 rounded-full object-cover object-top"
                  />
                )}
                <div className="ml-2 lg:ml-4 md:ml-2">
                  <div
                    onClick={() => handleProfileNavigation(post.articleUserId)}
                    className="text-lg cursor-pointer lg:text-xl font-semibold"
                  >
                    {post.articleUsername}
                  </div>
                  <div className="text-md text-gray-500">
                    {post.articleUserLocation
                      ? post.articleUserLocation
                      : "location"}
                  </div>
                </div>
              </div>
              <div>
                {post.description.length > 100 ? (
                  <div>
                    <p
                      className="xss:text-md sm:text-lg xss:pb-1 text-gray-600 cursor-pointer"
                      onClick={() =>
                        navigate(`/ArticleDetails/${post.articleUrl}`)
                      }
                    >
                      {expandDescription
                        ? post.description
                        : post.description.slice(0, 100)}
                      {!expandDescription && (
                        <span className="text-blue-500 font-medium">
                          ......
                        </span>
                      )}
                    </p>
                    <span
                      onClick={() => setExpandDescription(!expandDescription)}
                      className="text-blue-500 cursor-pointer text-sm font-medium"
                    >
                      {expandDescription ? "Show Less" : "Read More"}
                    </span>
                  </div>
                ) : (
                  <p
                    className="xss:text-md sm:text-lg xss:pb-1 text-gray-600 cursor-pointer"
                    onClick={() =>
                      navigate(`/ArticleDetails/${post.articleId}`)
                    }
                  >
                    {post.description}
                  </p>
                )}
              </div>
              <Link
                to={post?.image}
                rel="noreferrer"
                target="_blank"
                className="bg-primary text-white font-bold  py-2 mt-4 rounded px-[2vw] text-center xl:py-[0.3vw] xss:w-[35%] md:w-[25%] lg:w-[35%] xl:w-[25%]"
              >
                Download
              </Link>
            </div>
          </div>
          <div className="flex justify-between my-1 items-center sm:mx-9">
            <div className="flex items-center space-x-2">
              <FontAwesomeIcon
                onClick={() =>
                  handleLike(
                    post.am_i_liked ? "unlike" : "like",
                    post.articleId,
                    "article"
                  )
                }
                icon={post.am_i_liked ? solidHeart : regularHeart}
                className="text-red-600 cursor-pointer text-xl"
              />
              <span className="lg:text-lg xss:text-base">
                {post.likeCount} {post.am_i_liked ? "likes" : "like"}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <img
                src={weuieyesonfilled}
                alt="Views"
                className="sm:w-7 sm:h-7 xss:w-5 xss:h-5 cursor-pointer"
              />
              <span className="text-lg xss:text-base">
                {post.viewsCount ? post.viewsCount : 1} Views
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <img
                src={openmojishare}
                alt="Share"
                className="sm:w-7 sm:h-7 xss:h-6 xss:w-6 cursor-pointer"
              />
              <span className="text-lg xss:text-base">Share</span>
            </div>
            <div
              className="flex items-center space-x-2 "
              onClick={() =>
                handleRemoveSaved("deleteSave", post.articleId, "article")
              }
            >
              <FontAwesomeIcon
                icon={solidBookmark}
                className="text-gray-600 cursor-pointer"
              />
              <span>Saved</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Savedfiles;
