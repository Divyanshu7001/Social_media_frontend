import React from "react";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import {
  ProfileDeleteIcon,
  ProfileEditIcon,
} from "@/components/utils/Icons/Icons";
const Funding = ({
  toggleSection,
  fundingOpen,
  setbutton4Clicked,
  setAddData,
  setEditData,
  setPopup,
  fundingDetails,
  handleDataDelete,
  setFundingDetailsToEdit,
}) => {
  return (
    <div>
      <div
        onClick={() => toggleSection("funding")}
        className="p-4 flex justify-between border-2 border-gray-300 rounded-[10px] xss:my-4"
      >
        <div>
          <div className="flex">
            <h3 className="text-lg font-medium pr-2">Funding</h3>
            <button>
              {fundingOpen ? (
                <KeyboardArrowUpIcon />
              ) : (
                <KeyboardArrowDownIcon />
              )}
            </button>
          </div>
        </div>
        <div>
          <button
            onClick={() => {
              setbutton4Clicked((prev) => !prev);
              setAddData(true);
              setPopup((prev) => !prev);
            }}
            className="mt-2 lg:mt-0 bg-[#0000ff] text-white py-[7px] px-[21px] rounded-full"
          >
            + Add
          </button>
        </div>
      </div>
      {fundingOpen && (
        <>
          {fundingDetails.length > 0 ? (
            <>
              {fundingDetails.map((funding, index) => (
                <div
                  key={funding.id || index}
                  className="mt-3 border-2 border-gray-200 rounded-lg xss:mx-3 xs:mx-0 xs:mr-10 xs:ml-5 py-6 px-6 relative transition-all duration-300 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100 group bg-gradient-to-br from-white to-emerald-50"
                >
                  <div className="flex flex-col space-y-2.5">
                    {/* Funding Organization and Type */}
                    <div className="rounded-lg">
                      <div className="flex flex-col lg:flex-row lg:items-center sm:gap-2">
                        <div className="flex flex-row items-center gap-1.5">
                          <span className="text-sm font-bold text-black uppercase tracking-wide">
                            Agency:
                          </span>
                          <span className="text-lg text-gray-800 truncate">
                            {funding.funding_agency_name}
                          </span>
                        </div>
                        <span className="text-gray-400 hidden lg:block">|</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm uppercase font-bold text-black">
                            Type:
                          </span>
                          <span className="text-md text-gray-700 py-1 rounded-full">
                            {funding.funding_type}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Project Name */}
                    <div className="rounded-lg -mt-1">
                      <div className="flex flex-row items-center gap-1.5">
                        <span className="text-sm font-bold text-black uppercase tracking-wide">
                          Project:
                        </span>
                        <span className="text-base text-gray-800 truncate">
                          {funding.title}
                        </span>
                      </div>
                    </div>

                    {/* Project Link */}
                    {funding.project_link && (
                      <div className="rounded-lg">
                        <div className="flex flex-row items-center gap-1.5">
                          <span className="text-sm font-bold text-black uppercase tracking-wide">
                            Link:
                          </span>
                          <a
                            href={funding.project_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base text-blue-600 hover:text-blue-800 underline break-all transition-colors duration-200"
                          >
                            {funding.project_link}
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Duration */}
                    <div className="rounded-lg">
                      <div className="flex flex-row items-center gap-1.5">
                        <span className="text-sm font-bold text-black uppercase tracking-wide">
                          Duration:
                        </span>
                        <span className="text-base text-gray-800">
                          {funding.start_date} - {funding.end_date}
                        </span>
                      </div>
                    </div>

                    {/* Amount */}
                    <div className="mb-6 rounded-lg">
                      <div className="flex flex-row items-center gap-1.5">
                        <span className="text-sm font-bold text-black uppercase tracking-wide">
                          Amount:
                        </span>
                        <span className="text-sm text-green-800 py-1 rounded-full">
                          ${funding.total_funding_amt}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 absolute bottom-3 right-3 transition-opacity duration-300">
                    <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200">
                      <ProfileEditIcon
                        onClick={() => {
                          setbutton4Clicked((prev) => !prev);
                          setPopup((prev) => !prev);
                          setEditData(true);
                          setFundingDetailsToEdit(funding);
                        }}
                        className="text-4xl text-blue-600 hover:text-blue-700 bg-transparent rounded-full p-1 cursor-pointer transition-colors duration-200"
                      />
                    </div>
                    <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200">
                      <ProfileDeleteIcon
                        onClick={() => {
                          handleDataDelete({
                            dataId: funding.id,
                            dataType: "funding_details",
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
              Please Add Funding Details
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Funding;
