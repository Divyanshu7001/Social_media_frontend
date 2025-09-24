import React, { useRef, useState } from "react";

import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import rectangle64 from "@/assets/img/rectangle-64.png";
import rectangle65 from "@/assets/img/rectangle-65.png";
import Navbar from "@/components/layout/Navbar";
export const UploadPage = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleChooseFileClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type (PDF)
      if (file.type !== "application/pdf") {
        setError("Please upload a valid PDF file.");
        setSelectedFile(null);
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
        setError("File size should be less than 2MB.");
        setSelectedFile(null);
        toast.error("File size should be less than 2MB", {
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

      setSelectedFile(file);
      setError(null);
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

  const handleFileRemove = () => {
    setSelectedFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    toast.success("File removed successfully", {
      style: {
        borderRadius: "8px",
        background: "#f8f9fa",
        color: "#212529",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        padding: "12px 20px",
      },
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleNextClick = () => {
    if (!selectedFile) {
      setError("Please select a file before proceeding.");
      return;
    }
    if (selectedFile.type === "application/pdf") {
      setError(null);
    } else {
      setError("Please upload a valid PDF file.");
      return;
    }
    navigate("/UploadPaperDetails", { state: { selectedFile } });
  };

  return (
    <>
      <Navbar />
      <div className="bg-white flex justify-center items-center w-full">
        <div className="flex justify-between gap-10">
          {/* left */}
          <div className="hidden lg:block">
            <img alt="Rectangle" src={rectangle65} />
          </div>
          {/* center */}
          <div className="p-5 ">
            <h1 className="text-2xl font-bold text-center mt-10 lg:mt-24 ">
              {" "}
              UPLOAD YOUR PAPER
            </h1>
            <p className="mt-5 text-center font-semibold p-0 md:px-5">
              Upload Your Paper which contributes to the advancement of
              knowledge in the field of information technology by submitting
              your research to our journal.
            </p>
            <div className="border-2 flex flex-col justify-center items-center rounded my-5 py-10 w-full sm:w-2/3 md:w-2/3 mx-auto">
              {!selectedFile ? (
                <>
                  <h4 className="text-lg font-semibold">
                    Drag and drop a file
                  </h4>
                  <h4 className="text-lg mt-4 font-semibold">or</h4>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                    accept=".pdf"
                  />

                  <button
                    className="bg-primary px-9 py-3 mt-5 text-white w-30 mx-auto rounded"
                    onClick={handleChooseFileClick}
                  >
                    Choose a File
                  </button>
                  {error && (
                    <p className="text-red-500 font-bold mt-3">{error}</p>
                  )}
                </>
              ) : (
                <>
                  <div className="w-full max-w-md">
                    {/* File Info Display */}
                    <div className="relative bg-primary rounded-lg px-5 py-3 mb-4">
                      <FontAwesomeIcon
                        icon={faTimes}
                        onClick={handleFileRemove}
                        className="text-white text-xl absolute top-2.5 right-3 cursor-pointer"
                      />
                      <div className="flex items-center space-x-4">
                        <div className="bg-primary p-2.5 border rounded-lg">
                          <svg
                            className="w-8 h-8 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <input
                          type="file"
                          ref={fileInputRef}
                          style={{ display: "none" }}
                          onChange={handleFileChange}
                          accept=".pdf"
                        />
                        <div className="flex-1">
                          <p className="text-lg font-medium text-white text-wrap break-all">
                            {selectedFile.name}
                          </p>
                          <p className="text-sm text-white">
                            Size: {formatFileSize(selectedFile.size)} • Type:
                            PDF
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3 justify-center mb-4">
                      <button
                        type="button"
                        onClick={handleChooseFileClick}
                        className="px-6 py-2 bg-white border border-gray-300 text-primary rounded-lg text-sm font-semibold"
                      >
                        Change File
                      </button>
                      <div className="text-center">
                        <button
                          className="bg-primary px-9 py-2.5 text-white w-30 mx-auto rounded font-semibold"
                          onClick={handleNextClick}
                        >
                          Next
                        </button>
                      </div>
                    </div>

                    {/* Next Button */}
                  </div>
                  {error && (
                    <p className="text-red-500 font-bold mt-3">{error}</p>
                  )}
                </>
              )}
            </div>
          </div>
          {/* right */}
          <div className="hidden lg:block">
            <img className="object-cover" alt="Rectangle" src={rectangle64} />
          </div>
        </div>
      </div>
    </>
  );
};

export default UploadPage;
