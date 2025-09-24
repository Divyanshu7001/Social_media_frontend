import React from "react";

import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { BiSolidEditAlt } from "react-icons/bi";

// Centralized icon components for consistent usage across the application

// Edit Icon Component
export const EditIcon = ({
  className = "text-2xl text-black",
  onClick,
  ...props
}) => <BiSolidEditAlt className={className} onClick={onClick} {...props} />;

// Delete Icon Component using FontAwesome trash icon
export const DeleteIcon = ({
  className = "text-lg text-black",
  onClick,
  ...props
}) => (
  <FontAwesomeIcon
    icon={faTrash}
    className={className}
    onClick={onClick}
    {...props}
  />
);

// Profile Button Delete Icon (for profile sections with blue background)
export const ProfileDeleteIcon = ({
  className = "text-2xl text-white bg-[#0000ff] rounded-xl p-2 cursor-pointer",
  onClick,
  ...props
}) => (
  <FontAwesomeIcon
    icon={faTrash}
    className={className}
    onClick={onClick}
    {...props}
  />
);

// Connection Delete Icon (for connections page)
export const ConnectionDeleteIcon = ({
  className = "xss:text-2xl cursor-pointer  text-gray-600 rounded-xl p-1 mr-5 mb-2",
  onClick,
  ...props
}) => (
  <FontAwesomeIcon
    icon={faTrash}
    className={className}
    onClick={onClick}
    {...props}
  />
);

// Profile Edit Icon (for profile sections with blue background)
export const ProfileEditIcon = ({
  className = "text-4xl text-white bg-[#0000ff] rounded-xl p-1 cursor-pointer",
  onClick,
  ...props
}) => <BiSolidEditAlt className={className} onClick={onClick} {...props} />;
