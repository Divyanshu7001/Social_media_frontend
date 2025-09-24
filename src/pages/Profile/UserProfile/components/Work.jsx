import React from "react";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import {
  ProfileDeleteIcon,
  ProfileEditIcon,
} from "@/components/utils/Icons/Icons";
const Work = ({
  toggleSection,
  workOpen,
  setbutton5Clicked,
  setAddData,
  setEditData,
  setPopup,
  works,
  handleDataDelete,
  setWorkToEdit,
}) => {
  return (
    <div>
      <div
        onClick={() => toggleSection("work")}
        className="p-4 flex justify-between border-2 border-gray-300 rounded-[10px] xss:my-4"
      >
        <div>
          <div className="flex">
            <h3 className="text-lg font-medium pr-2">Work</h3>
            <button>
              {workOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </button>
          </div>
        </div>
        <div>
          <button
            onClick={() => {
              setbutton5Clicked((prev) => !prev);
              setAddData(true);
              setPopup((prev) => !prev);
            }}
            className="mt-2 lg:mt-0 bg-[#0000ff] text-white py-[7px] px-[21px] rounded-full"
          >
            + Add
          </button>
        </div>
      </div>
      {workOpen && (
        <>
          {works.length > 0 ? (
            <>
              {works.map((work, index) => (
                <div
                  key={work.id || index}
                  className="mt-3 border-2 border-gray-200 rounded-lg xss:mx-3 xs:mx-0 xs:mr-10 xs:ml-5 py-6 px-6 relative transition-all duration-300 hover:border-teal-300 hover:shadow-lg hover:shadow-teal-100 group bg-gradient-to-br from-white to-teal-50"
                >
                  {/* Work Title and Publication Date */}
                  <div className="px-2  rounded-lg">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-row items-center gap-1.5">
                        <span className="text-sm font-bold text-black uppercase tracking-wide">
                          Title:
                        </span>
                        <span className="text-md truncate text-gray-800 flex-1">
                          {work.work_title}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-sm uppercase font-bold text-black">
                          Published:
                        </span>
                        <span className="text-sm text-gray-700 py-1 rounded-full">
                          {work.publication_date}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Work Type */}
                  <div className="px-2 rounded-lg flex flex-row items-center mb-6 gap-2">
                    <div className="flex flex-row items-center gap-1.5">
                      <span className="text-sm font-bold text-black uppercase tracking-wide">
                        Type:
                      </span>
                      <span className="text-base text-gray-800 py-1 rounded-full inline-block w-fit">
                        {work.work_type}
                      </span>
                    </div>
                    <span className="text-gray-400">|</span>
                    <div className="flex flex-row gap-1.5 items-center">
                      <span className="text-sm font-bold text-black uppercase tracking-wide">
                        Link:
                      </span>
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base text-blue-600 hover:text-blue-800 underline break-all transition-colors duration-200"
                      >
                        {work.link ? work.link : "NA"}
                      </a>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 absolute bottom-3 right-3 transition-opacity duration-300">
                    <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200">
                      <ProfileEditIcon
                        onClick={() => {
                          setbutton5Clicked((prev) => !prev);
                          setEditData(true);
                          setWorkToEdit(work);
                          setPopup((prev) => !prev);
                        }}
                        className="text-4xl text-blue-600 hover:text-blue-700 bg-transparent rounded-full p-1 cursor-pointer transition-colors duration-200"
                      />
                    </div>
                    <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200">
                      <ProfileDeleteIcon
                        onClick={() => {
                          handleDataDelete({
                            dataId: work.id,
                            dataType: "works",
                          });
                        }}
                        className="text-2xl text-red-600 hover:text-red-700 bg-transparent rounded-full p-2 cursor-pointer transition-colors duration-200"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="mt-1 border-[1px] text-lg rounded-[10px] xss:mx-3 xs:mx-0 xss:px-3 xss:leading-7 xs:mr-10 xs:ml-5 xs:px-7 py-6 xs:leading-5 relative">
              Please Add Work Details
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Work;
