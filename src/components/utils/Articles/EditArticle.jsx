import React, { useState, useContext, useRef, useEffect } from "react";

// import "../style/UploadPaperDetails.css";
import toast from "react-hot-toast";

import api from "@/components/api/api.js";
import { validate } from "@/components/utils/Form/formValidator.js";
import { Context } from "@/context/ContextProvider.jsx";

export const EditArticle = ({ article, setOpenEditArticleMenu }) => {
  const { user } = useContext(Context);
  const [users, setUsersList] = useState([]);
  const [articleFile, setArticleFile] = useState(null);
  const [articleFileUrl, setArticleFileUrl] = useState(article.article);
  console.log("Fetched Article: ", article);

  useEffect(() => {
    const downloadArticle = async () => {
      try {
        const response = await api.post("/downloadArticle", {
          id: article.id,
          user_id: user.id,
        });
        const blob = new Blob([response.data], {
          type: "application/pdf",
        });
        //const url = URL.createObjectURL(blob);
        const file = new File([blob], `${article.article_url}.pdf`, {
          type: "application/pdf",
        });
        setArticleFile(file);
      } catch (error) {
        console.error("Error downloading article:", error);
      }
    };
    const fetchUsers = async () => {
      try {
        await api
          .post("/userList")
          .then((res) => {
            setUsersList(res.data.users);
          })
          .catch((err) => {
            console.error("Error fetching user list:", err);
          });
      } catch (error) {
        console.error("Error fetching user list:", error);
      }
    };
    downloadArticle();
    fetchUsers();
  }, []);

  const [formData, setFormData] = useState({
    paperTitle: "",
    abstract: "",
    publicationName: "",
    year: "",
    link: "",
    doi: "",
    research_interest: "",
    category: "",
  });

  const [coAuthors, setCoAuthors] = useState(
    article.authors.length > 0 ? article.authors : []
  );
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [showUserList, setShowUserList] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [newCoAuthor, setNewCoAuthor] = useState("");
  const [errors, setErrors] = useState({});

  const [existingAuthors, setExistingAuthors] = useState([]);
  const [newAuthors, setNewAuthors] = useState([]);
  //console.log(selectedFile);

  // Define refs for each field
  const refs = {
    paperTitle: useRef(),
    abstract: useRef(),
    publicationName: useRef(),
    year: useRef(),
    link: useRef(),
    doi: useRef(),
    research_interest: useRef(),
    category: useRef(),
    coAuthors: useRef(),
  };

  // Set initial form values and file on mount
  useEffect(() => {
    if (article) {
      setFormData({
        paperTitle: article.paper_title || "",
        abstract: article.abstract || "",
        publicationName: article.publication_name || "",
        year: article.year || "",
        link: article.link || "",
        doi: article.doi || "",
        research_interest: article.research_interest || "",
        category: article.section || "",
      });
      // Set article file as URL (for preview)
      if (article.article) {
        setArticleFile(article.article);
      }
    }
  }, [article]);

  const fileInputRef = useRef(null);

  const handleChooseFileClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type (PDF)
      if (file.type !== "application/pdf") {
        toast.error("Please select a PDF file", {
          style: {
            borderRadius: "8px",
            background: "#f8f9fa",
            color: "#212529",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            padding: "12px 20px",
          },
        });
        return;
      }
      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File size should be less than 10MB", {
          style: {
            borderRadius: "8px",
            background: "#f8f9fa",
            color: "#212529",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            padding: "12px 20px",
          },
        });
        return;
      }
      setArticleFile(file);
      setArticleFileUrl(URL.createObjectURL(file));
      toast.success("File selected successfully", {
        style: {
          borderRadius: "8px",
          background: "#f8f9fa",
          color: "#212529",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          padding: "12px 20px",
        },
      });
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    // Prepare values for validation
    const values = [
      { label: "Paper Title", paperTitle: formData.paperTitle },
      { label: "Abstract", abstract: formData.abstract },
      { label: "Publication Name", publicationName: formData.publicationName },
      { label: "Year", year: formData.year },
      { label: "Link", link: formData.link },
      { label: "DOI", doi: formData.doi },
      {
        label: "Research Interests",
        research_interest: formData.research_interest,
      },
      { label: "Category", category: formData.category },
      {
        label: "Co-Authors",
        coAuthors: coAuthors.length ? coAuthors.join(", ") : "",
      },
    ];
    if (!validate({ values, setErrors })) {
      // Focus the first error field
      const firstErrorKey = Object.keys(errors)[0];
      if (firstErrorKey && refs[firstErrorKey] && refs[firstErrorKey].current) {
        refs[firstErrorKey].current.focus();
      }
      return;
    }

    if (
      !formData.paperTitle ||
      !formData.abstract ||
      !formData.publicationName ||
      !formData.year ||
      !formData.doi ||
      !formData.research_interest ||
      !formData.category ||
      coAuthors.length === 0
    ) {
      let errorMessage = "Please fill in all the required fields.";
      if (!articleFile) {
        errorMessage = "Please select a PDF file to upload.";
      }
      toast.error(errorMessage, {
        style: {
          borderRadius: "8px",
          background: "#f8f9fa",
          color: "#212529",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          padding: "12px 20px",
        },
      });
      return; // Prevent API call if validation fails
    }
    const updatedCoAuhors = [...coAuthors, ...newAuthors];
    const data = new FormData();
    data.append("user_id", user.id);
    data.append("id", article.id);
    data.append("paper_title", formData.paperTitle);
    data.append("abstract", formData.abstract);
    data.append("publication_name", formData.publicationName);
    data.append("year", formData.year);
    data.append("doi", formData.doi);
    data.append("authors", updatedCoAuhors);
    data.append("research_interest", formData.research_interest);
    data.append("section", formData.category);
    data.append("link", formData.link);
    data.append("article", articleFile);
    try {
      const response = await api.post("editJournal", data, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Response: ", response.data);

      toast.success(response.data.message, {
        style: {
          borderRadius: "8px",
          background: "#f8f9fa",
          color: "#212529",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          padding: "12px 20px",
        },
      });
      setNewAuthors([]);
      setOpenEditArticleMenu(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCoAuthorChange = (e) => {
    const input = e.target.value;
    setFormData({ ...formData, coAuthor: input });

    if (input.trim()) {
      const filtered = users.filter((user) =>
        user?.name.toLowerCase().includes(input.toLowerCase())
      );
      setFilteredUsers(filtered);
      setShowUserList(true);
    } else {
      setShowUserList(false);
    }
  };

  const addCoAuthor = (author) => {
    //console.log("Adding Co-Author:", author);
    if (!author || !author.name) return;
    const name = author?.name;
    //console.log("Existing Authors:", existingAuthors);
    if (!existingAuthors.includes(name)) {
      setExistingAuthors([...existingAuthors, name]);
      setCoAuthors([...coAuthors, author]);
    }
    setShowUserList(false);
  };

  const handleAddNewCoAuthor = () => setShowPopup(true);

  const handleNewCoAuthorSubmit = () => {
    if (newCoAuthor.trim() && !newAuthors.includes(newCoAuthor)) {
      setNewAuthors([...newAuthors, newCoAuthor.trim()]);
    }
    setNewCoAuthor("");
    setShowPopup(false);
  };

  const handlePopupClose = () => setShowPopup(false);

  const removeCoAuthor = (authorToRemove) => {
    setCoAuthors(coAuthors.filter((author) => author !== authorToRemove));
  };

  const removeNewCoAuthor = (authorToRemove) => {
    setNewAuthors(newAuthors.filter((author) => author !== authorToRemove));
  };

  return (
    <>
      <div className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm flex min-h-screen justify-center items-center z-50">
        <div className="flex flex-col w-[55%]">
          {/*relative h-[1659px] overflow-hidden w-[1440px] */}
          <div className=" bg-gray-100 w-full h-full ">
            <h1 className="text-3xl font-bold text-gray-700 text-center my-5 md:my-10">
              Update Paper Details
            </h1>

            <div className="bg-gray-200 p-5 md:p-10 mb-10 rounded-lg shadow-md w-11/12  md:w-11/12 lg:w-[75%] mx-auto flex flex-col">
              {/* PDF File Preview and Upload */}
              <div className="mb-6 flex flex-col md:flex-row md:items-center md:gap-6">
                <div className="flex-1">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    File
                  </label>
                  {articleFileUrl && articleFileUrl != null ? (
                    <span className="text-gray-700">{articleFileUrl}</span>
                  ) : (
                    <span className="text-gray-400">File Not Available</span>
                  )}
                </div>
                <div className="flex mt-4 gap-6 w-[40%]">
                  {articleFileUrl ? (
                    <button
                      onClick={() => window.open(articleFileUrl, "_blank")}
                      className="block w-full py-2 text-sm font-semibold bg-primary text-white hover:bg-blue-700"
                    >
                      View Current PDF
                    </button>
                  ) : (
                    <span className="text-gray-400">File Not Available</span>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <button
                    onClick={handleChooseFileClick}
                    className="block w-full py-2 text-sm font-semibold bg-primary text-white hover:bg-blue-700"
                  >
                    Change File
                  </button>
                </div>
              </div>
              <div className="md:flex md:flex-row  gap-8 ">
                <div className="w-full">
                  <div className="mb-4">
                    <label
                      htmlFor="paperTitle"
                      className="block text-lg font-semibold text-gray-700"
                    >
                      Paper Title
                    </label>
                    <input
                      type="text"
                      name="paperTitle"
                      placeholder="Enter Title"
                      value={formData.paperTitle}
                      onChange={handleChange}
                      className={`w-full p-4 border border-gray-300 rounded-md mt-2 focus:outline-none ${
                        errors.paperTitle
                          ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                          : ""
                      }`}
                      ref={refs.paperTitle}
                    />
                    {errors.paperTitle && (
                      <span className="text-red-500 font-semibold mt-1">
                        {errors.paperTitle}
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="abstract"
                      className="block text-lg font-semibold text-gray-700"
                    >
                      Abstract
                    </label>
                    <textarea
                      name="abstract"
                      value={formData.abstract}
                      onChange={handleChange}
                      className={`w-full p-4 border border-gray-300 rounded-md mt-2 h-[150px] resize-none focus:outline-none ${
                        errors.abstract
                          ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                          : ""
                      }`}
                      ref={refs.abstract}
                    ></textarea>
                    {errors.abstract && (
                      <span className="text-red-500 font-semibold mt-1">
                        {errors.abstract}
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="link"
                      className="block text-lg font-semibold text-gray-700"
                    >
                      Link
                    </label>
                    <input
                      type="text"
                      name="link"
                      value={formData.link}
                      onChange={handleChange}
                      className={`w-full p-4 border border-gray-300 rounded-md mt-2 focus:outline-none ${
                        errors.link
                          ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                          : ""
                      }`}
                      ref={refs.link}
                    />
                    {errors.link && (
                      <span className="text-red-500 font-semibold mt-1">
                        {errors.link}
                      </span>
                    )}
                  </div>

                  <label
                    htmlFor="author"
                    className="block text-lg font-semibold text-gray-700 mt-4"
                  >
                    Authors
                  </label>
                  <div className="p-4 rounded-md border border-gray-300">
                    <div className="flex flex-col mb-2 md:mb-1">
                      <input
                        type="text"
                        name="coAuthor"
                        onChange={handleCoAuthorChange}
                        placeholder="Enter Co-Author Name"
                        className={`p-4 border border-gray-300 rounded-md mr-2 w-full lg:w-[95%] focus:outline-none mb-1 ${
                          errors.coAuthors
                            ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                            : ""
                        }`}
                        ref={refs.coAuthors}
                      />

                      {showUserList && (
                        <ul className="max-h-[150px] overflow-y-auto mb-2 -mt-1 lg:max-w-[95%] bg-white border border-gray-300 space-y-1 rounded-md p-2">
                          {filteredUsers.length ? (
                            filteredUsers.map((user, index) => (
                              <li
                                key={index}
                                onClick={() => addCoAuthor(user)}
                                className="block w-full cursor-pointer px-2 py-0.5 rounded-md text-left text-lg font-semibold text-gray-600"
                              >
                                {user?.name}
                              </li>
                            ))
                          ) : (
                            <div className="text-center flex">
                              <p>No users found ? &nbsp;</p>
                              <p
                                onClick={handleAddNewCoAuthor}
                                className="text-blue-500 cursor-pointer"
                              >
                                Add New
                              </p>
                            </div>
                          )}
                        </ul>
                      )}
                      <div className="flex flex-wrap">
                        {coAuthors.map((author, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-2"
                          >
                            <p className="px-4 py-2  bg-white border border-gray-300 rounded-full cursor-pointer">
                              {author}
                              <span
                                className="ml-2 cursor-pointer"
                                onClick={() => removeCoAuthor(author)}
                              >
                                ✕
                              </span>
                            </p>
                          </div>
                        ))}
                        {newAuthors.map((author, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-2"
                          >
                            <p className="px-4 py-2  bg-white border border-gray-300 rounded-full cursor-pointer">
                              {author}
                              <span
                                className="ml-2 cursor-pointer"
                                onClick={() => removeNewCoAuthor(author)}
                              >
                                ✕
                              </span>
                            </p>
                          </div>
                        ))}
                      </div>
                      <p
                        className="text-blue-500 cursor-pointer ml-2"
                        onClick={handleAddNewCoAuthor}
                      >
                        +Add Co-Author
                      </p>
                    </div>

                    {errors.coAuthors && (
                      <span className="text-red-500 font-semibold mt-1">
                        {errors.coAuthors}
                      </span>
                    )}
                  </div>
                </div>

                <div className="w-full">
                  <div className="mb-4">
                    <label
                      htmlFor="publicationName"
                      className="block text-lg font-semibold text-gray-700"
                    >
                      Publication Name
                    </label>
                    <input
                      type="text"
                      name="publicationName"
                      placeholder="Enter Publication Name"
                      value={formData.publicationName}
                      onChange={handleChange}
                      className={`w-full p-4 border border-gray-300 rounded-md mt-2 focus:outline-none ${
                        errors.publicationName
                          ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                          : ""
                      }`}
                      ref={refs.publicationName}
                    />
                    {errors.publicationName && (
                      <span className="text-red-500 font-semibold mt-1">
                        {errors.publicationName}
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="year"
                      className="block text-lg font-semibold text-gray-700"
                    >
                      Year
                    </label>
                    <input
                      type="text"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      className={`w-full p-4 border border-gray-300 rounded-md mt-2 focus:outline-none ${
                        errors.year
                          ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                          : ""
                      }`}
                      ref={refs.year}
                    />
                    {errors.year && (
                      <span className="text-red-500 font-semibold mt-1">
                        {errors.year}
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="doi"
                      className="block text-lg font-semibold text-gray-700"
                    >
                      DOI
                    </label>
                    <input
                      type="text"
                      name="doi"
                      value={formData.doi}
                      onChange={handleChange}
                      className={`w-full p-4 border border-gray-300 rounded-md mt-2 focus:outline-none ${
                        errors.doi
                          ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                          : ""
                      }`}
                      ref={refs.doi}
                    />
                    {errors.doi && (
                      <span className="text-red-500 font-semibold mt-1">
                        {errors.doi}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="mb-4">
                      <label
                        htmlFor="category"
                        className="block text-lg font-semibold text-gray-700"
                      >
                        Category
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className={`w-full p-4 border bg-white border-gray-300 rounded-md mt-2 focus:outline-none ${
                          errors.category
                            ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                            : ""
                        }`}
                        ref={refs.category}
                      >
                        <option value="">Select Category</option>
                        <option value="research">Research</option>
                        <option value="review">Review</option>
                        <option value="case study">Case Study</option>
                      </select>
                      {errors.category && (
                        <span className="text-red-500 font-semibold mt-1">
                          {errors.category}
                        </span>
                      )}
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="research_interest"
                        className="block text-lg font-semibold text-gray-700"
                      >
                        Research Interests
                      </label>
                      <input
                        type="text"
                        name="research_interest"
                        value={formData.research_interest}
                        onChange={handleChange}
                        className={`w-full p-4 border border-gray-300 rounded-md mt-2 focus:outline-none ${
                          errors.research_interest
                            ? "border-red-500 focus:border-red-500 ring-2 ring-red-200"
                            : ""
                        }`}
                        ref={refs.research_interest}
                      />
                      {errors.research_interest && (
                        <span className="text-red-500 font-semibold mt-1">
                          {errors.research_interest}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {showPopup && (
              <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white p-6 rounded-lg shadow-md w-[400px] text-center">
                  <h3 className="mb-4 text-xl font-semibold">
                    Add New Co-Author
                  </h3>
                  <input
                    type="text"
                    value={newCoAuthor}
                    onChange={(e) => setNewCoAuthor(e.target.value)}
                    placeholder="Enter Co-Author Name"
                    className="w-full p-4 border border-gray-300 rounded-md mt-2"
                  />
                  <button
                    onClick={handleNewCoAuthorSubmit}
                    className="bg-blue-500 text-white px-6 mx-2 py-2 rounded-md mt-4"
                  >
                    Add
                  </button>
                  <button
                    onClick={handlePopupClose}
                    className="bg-gray-500 text-white px-6 mx-2 py-2 rounded-md mt-2"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-row justify-center items-center gap-8">
              <div
                className=" text-center px-10 py-3 mb-10 text-primary border border-primary text-lg font-semibold rounded-md cursor-pointer"
                onClick={() => setOpenEditArticleMenu(false)} // You may want to define a handleCancel function
              >
                Cancel
              </div>
              <div
                className="bg-primary text-center px-12 py-3.5 mb-10 text-white text-lg font-semibold rounded-md cursor-pointer"
                onClick={handleUpload}
              >
                Update
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
