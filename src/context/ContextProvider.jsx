
import React, { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const Context = createContext({ isAuthenticated: false });

const ContextProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({});
  const [token, setToken] = useState(null);
  const [profileData, setProfileData] = useState({});
  const [savedFiles, setSavedFiles] = useState({ posts: [], articles: [] });
  const [myUploads, setMyUploads] = useState({ posts: [], articles: [] });
  const [followingData, setFollowingData] = useState([]);
  const [followersData, setFollowersData] = useState([]);
  const [popup, setPopup] = useState(false);
  const [btn, setBtn] = useState(null);
  const [fetchData, setFetchData] = useState(false);

  const toggle = () => setPopup(!popup);

  return (
    <Context.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        user,
        setUser,
        token,
        setToken,
        profileData,
        setProfileData,
        savedFiles,
        setSavedFiles,
        myUploads,
        setMyUploads,
        followersData,
        setFollowersData,
        followingData,
        setFollowingData,
        fetchData,
        setFetchData,
        popup,
        setPopup,
        toggle,
        btn,
        setBtn,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
