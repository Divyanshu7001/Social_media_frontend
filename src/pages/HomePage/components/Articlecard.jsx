import React, { useState, useEffect, useContext } from "react";

import {
  faHeart as regularHeart,
  faBookmark as regularBookmark,
} from "@fortawesome/free-regular-svg-icons";
import {
  faEye,
  faShareAlt,
  faHeart as solidHeart,
  faBookmark as solidBookmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import api from "@/components/api/api.js";
import { EditArticle } from "@/components/utils/Articles/EditArticle";
import { DeleteIcon, EditIcon } from "@/components/utils/Icons/Icons";
import { Context } from "@/context/ContextProvider.jsx";

const ContextMenu = ({
  type,
  article_id,
  article_name,
  handleDelete,
  setOpenEditArticleMenu,
  setArticleToEdit,
}) => {
  const { token } = useContext(Context);

  const handleOpenEditArticle = async () => {
    console.log("Opening edit article menu for article ID:", article_id);

    try {
      const response = await api.post(
        "fetchArticle",
        {
          id: article_name,
        },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Fetched Article: ", response.data.article[0]);
      setArticleToEdit(response.data.article[0]);
      setOpenEditArticleMenu(true);
    } catch (error) {
      console.error("Error fetching article:", error);
      toast.error("Failed to Edit! please try again", {
        position: "top-right",
      });
      setOpenEditArticleMenu(false);
    }
  };

  return (
    <div className="absolute top-0 right-4 min-w-[110px] min-h-[30px] w-fit h-fit p-2 backdrop-blur-xl bg-gray-200  bg-opacity-20 rounded-lg">
      <div className="flex flex-col space-y-3">
        <div className="flex items-center space-x-2 cursor-pointer">
          <EditIcon />
          <p onClick={handleOpenEditArticle} className="text-md font-semibold">
            Edit
          </p>
        </div>
        <div className="flex items-center space-x-2 cursor-pointer">
          <DeleteIcon />
          <p
            onClick={() =>
              handleDelete(
                type === "post" ? "deletePost" : "deleteJournal",
                article_id,
                type
              )
            }
            className="text-md font-semibold"
          >
            Delete
          </p>
        </div>
      </div>
    </div>
  );
};

const ArticleCard = ({
  title,
  description,
  author,
  user_id,
  follow,
  article_id,
  likecount,
  like,
  saved,
  articleUrl,
  handleDelete,
}) => {
  // user_id => user follow user_id
  // follow => already follow or not check
  const { user } = useContext(Context);
  const [views, setViews] = useState(0);
  const [expandDescription] = useState(false);
  const [openArticlesContextMenuId, setOpenArticlesContextMenuId] =
    useState(null);

  const [openEditArticleMenu, setOpenEditArticleMenu] = useState(false);
  const [ArticleToEdit, setArticleToEdit] = useState(null);
  // Local state for optimistic updates
  const [localLike, setLocalLike] = useState(like);
  const [localSaved, setLocalSaved] = useState(saved);
  const [localLikeCount, setLocalLikeCount] = useState(likecount);
  const [localFollow, setLocalFollow] = useState(follow);

  // const handleLike = () => setLiked(!liked);
  const handleView = () => setViews(views + 1);
  const navigate = useNavigate();

  // Sync local state when props change
  useEffect(() => {
    setLocalLike(like);
    setLocalSaved(saved);
    setLocalLikeCount(likecount);
    setLocalFollow(follow);
  }, [like, saved, likecount, follow]);

  useEffect(() => {
    handleView();
  }, []);

  const handleFollow = async (action) => {
    // Optimistic update - immediately change UI
    const isFollowing = action === "follow";
    const previousFollow = localFollow;

    setLocalFollow(isFollowing);

    try {
      const data = new FormData();
      data.append("logged_id", user.id);
      data.append("follow_id", user_id);
      const response = await api.post(action, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      // Don't trigger full page refresh anymore
      // setDataFetch(true);
      // console.log(response);
      if (response.status === 201) {
        toast.success(response.data.message, {
          position: "top-right",
        });
      } else if (response.status === 200) {
        toast.success(response.data.message, {
          position: "top-right",
        });
      }
      // console.log(response)
      // window.location.reload();
    } catch (error) {
      // Revert optimistic update on error
      setLocalFollow(previousFollow);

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

      console.log(`Errors while ${action} user `, error);
    }
  };

  // Helper function to handle profile navigation
  const handleProfileNavigation = (userId) => {
    // Convert both to strings for comparison to handle type mismatch
    if (String(user.id) === String(userId)) {
      navigate("/profileView");
    } else {
      navigate(`/profile/${userId}`);
    }
  };

  const handleLike = async (action) => {
    // Optimistic update - immediately change UI
    const isLiking = action === "like";
    const previousLike = localLike;
    const previousLikeCount = localLikeCount;

    setLocalLike(isLiking);
    setLocalLikeCount(isLiking ? localLikeCount + 1 : localLikeCount - 1);

    try {
      const data = new FormData();
      data.append("user_id", user.id);
      data.append("article_id", article_id);
      data.append("type", "article");
      const response = await api.post(action, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 201) {
        toast.success(response.data.message, {
          position: "top-right",
        });
      } else if (response.status === 200) {
        toast.success(response.data.message, {
          position: "top-right",
        });
      }
    } catch (error) {
      // Revert optimistic update on error
      setLocalLike(previousLike);
      setLocalLikeCount(previousLikeCount);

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
      } else {
        toast.error("Failed to update like status", {
          position: "top-right",
        });
      }
      console.log(error);
    }
  };

  const handlesaved = async (action) => {
    // Optimistic update - immediately change UI
    const isSaving = action === "save";
    const previousSaved = localSaved;

    setLocalSaved(isSaving);

    try {
      const data = new FormData();
      data.append("user_id", user.id);
      data.append("article_id", article_id);
      data.append("type", "article");
      const response = await api.post(action, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      // console.log(response);
      if (response.status === 201) {
        toast.success(response.data.message, {
          position: "top-right",
        });
      } else if (response.status === 200) {
        toast.success(response.data.message, {
          position: "top-right",
        });
      }
    } catch (error) {
      // Revert optimistic update on error
      setLocalSaved(previousSaved);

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
      } else {
        toast.error("Failed to update save status", {
          position: "top-right",
        });
      }
      console.log(error);
    }
  };

  return (
    <>
      {openEditArticleMenu && (
        <EditArticle
          article={ArticleToEdit}
          setOpenEditArticleMenu={setOpenEditArticleMenu}
        />
      )}
      <div className="bg-white shadow-lg  px-4 mb-8  py-2  border-2 rounded-lg">
        <div className="xss:flex-col md:flex md:flex-row justify-between xss:items-start md:items-center">
          <Link
            to={`/ArticleDetails/${articleUrl}`}
            className="text-2xl font-semibold pe-5"
          >
            {title}
          </Link>
          <div className="flex xss:py-1 md:py-3 xss:justify-between md:justify-between xl:justify-normal items-center">
            <div className="flex gap-1 text-sm text-gray-500 md:hidden">
              By
              <p
                className="cursor-pointer"
                onClick={() => handleProfileNavigation(user_id)}
              >
                {author}
              </p>
            </div>
            <div className="flex relative">
              {String(user.id) !== String(user_id) && (
                <button
                  className="text-primary text-base  lg:text-lg xl:text-xl mr-4"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFollow(localFollow ? "unfollow" : "follow");
                  }}
                >
                  {localFollow ? "Unfollow" : "Follow"}
                </button>
              )}
              {String(user.id) === String(user_id) && (
                <MoreVertIcon
                  className="cursor-pointer"
                  onClick={() => {
                    setOpenArticlesContextMenuId(
                      openArticlesContextMenuId === article_id
                        ? null
                        : article_id
                    );
                  }}
                />
              )}
              {openArticlesContextMenuId === article_id && (
                <ContextMenu
                  type={"article"}
                  article_id={article_id}
                  article_name={articleUrl}
                  handleDelete={handleDelete}
                  setArticleToEdit={setArticleToEdit}
                  setOpenEditArticleMenu={setOpenEditArticleMenu}
                />
              )}
            </div>
          </div>
        </div>
        <div className="hidden mb-1 gap-1 text-sm text-gray-500 md:flex">
          By
          <p
            className="cursor-pointer"
            onClick={() => handleProfileNavigation(user_id)}
          >
            {author}
          </p>
        </div>
        {description.length > 100 ? (
          <div className="xss:text-md sm:text-lg xss:pb-1 text-gray-600 text-wrap">
            <span
              onClick={() => navigate(`/ArticleDetails/${articleUrl}`)}
              className="cursor-pointer"
            >
              {expandDescription ? description : description.slice(0, 130)}
            </span>
            <span
              onClick={() => navigate(`/ArticleDetails/${articleUrl}`)}
              className="text-lg cursor-pointer"
            >
              ......
            </span>
          </div>
        ) : (
          <p
            onClick={() => navigate(`/ArticleDetails/${articleUrl}`)}
            className="xss:text-md sm:text-lg xss:pb-1 text-gray-600 cursor-pointer"
          >
            {description}
          </p>
        )}
        <div className="flex justify-between mt-2 py-1 px-5 border-t-2 border-gray-200">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleLike(localLike ? "unlike" : "like")}
          >
            <FontAwesomeIcon
              icon={localLike ? solidHeart : regularHeart}
              className="text-red-600"
            />
            <span className="hidden xs:block">
              {localLikeCount} {localLike ? "Likes" : "Like"}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <FontAwesomeIcon icon={faEye} className="text-gray-600" />
            <span className="hidden xs:block">{views} Views</span>
          </div>
          <div className="flex items-center space-x-2">
            <FontAwesomeIcon icon={faShareAlt} className="text-gray-600" />
            <span className="hidden xs:block">Share</span>
          </div>
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handlesaved(localSaved ? "deleteSave" : "save")}
          >
            <FontAwesomeIcon
              icon={localSaved ? solidBookmark : regularBookmark}
              className="text-gray-600"
            />
            <span className="hidden xs:block">
              {localSaved ? "Saved" : "Save"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ArticleCard;
