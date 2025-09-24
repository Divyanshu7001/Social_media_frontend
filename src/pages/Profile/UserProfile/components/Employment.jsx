import React from "react";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import {
  ProfileDeleteIcon,
  ProfileEditIcon,
} from "@/components/utils/Icons/Icons";

const Employment = ({
  toggleSection,
  employmentOpen,
  setbutton1Clicked,
  setAddData,
  setEditData,
  setPopup,
  employeeData,
  handleDataDelete,
  setEmployeeToEdit,
}) => {
  return (
    <div>
      <div
        onClick={() => toggleSection("employment")}
        className="p-4 flex justify-between border-2 border-gray-300 rounded-[10px] xss:my-4"
      >
        <div className="flex">
          <h3 className="text-lg font-medium pr-2">Employment</h3>
          <button>
            {employmentOpen ? (
              <KeyboardArrowUpIcon />
            ) : (
              <KeyboardArrowDownIcon />
            )}
          </button>
        </div>

        <div>
          <button
            onClick={() => {
              setbutton1Clicked((prev) => !prev);
              setAddData(true);
              setPopup((prev) => !prev);
            }}
            className="mt-2 lg:mt-0 bg-[#0000ff] text-white py-[7px] px-[21px] rounded-full"
          >
            + Add
          </button>
        </div>
      </div>

      {employmentOpen && (
        <>
          {employeeData.length > 0 ? (
            <>
              {employeeData.map((employee, index) => (
                <div
                  key={employee.id || index}
                  className="mt-3 border-2 border-gray-200 rounded-lg xss:mx-3 xs:mx-0 xs:mr-10 xs:ml-5 py-6 px-6 relative transition-all duration-300 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100 group bg-gradient-to-br from-white to-gray-50"
                >
                  {/* Role and Department */}
                  <div className="p-2 rounded-lg">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-black uppercase tracking-wide">
                        Role:
                      </span>
                      <span className="text-lg text-gray-800">
                        {employee.role}
                      </span>
                      <span className="text-gray-400">|</span>
                      <span className="text-sm font-bold text-black uppercase tracking-wide">
                        Department:
                      </span>
                      <span className="text-lg text-gray-700">
                        {employee.department}
                      </span>
                    </div>
                  </div>

                  {/* Organization and Location */}
                  <div className="p-2 rounded-lg">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1">
                      <span className="text-sm font-bold text-black uppercase tracking-wide">
                        Organization:
                      </span>
                      <span className="text-base text-gray-800">
                        {employee.organization}, {employee.city},{" "}
                        {employee.region}
                      </span>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="mb-6 p-2 rounded-lg">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1">
                      <span className="text-sm font-bold text-black uppercase tracking-wide">
                        Duration:
                      </span>
                      <span className="text-base text-gray-800">
                        {employee.start_date} - {employee.end_date}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 absolute bottom-3 right-3 transition-opacity duration-300">
                    <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200">
                      <ProfileEditIcon
                        onClick={() => {
                          setbutton1Clicked((prev) => !prev);
                          setEditData(true);
                          setEmployeeToEdit(employee);
                          setPopup((prev) => !prev);
                        }}
                        className="text-4xl text-blue-600 hover:text-blue-700 bg-transparent rounded-full p-1 cursor-pointer transition-colors duration-200"
                      />
                    </div>
                    <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200">
                      <ProfileDeleteIcon
                        onClick={() => {
                          handleDataDelete({
                            dataId: employee.id,
                            dataType: "employee",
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
              Please Add Employment Details
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Employment;
