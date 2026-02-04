import React from "react";

const HamburgerIcon = ({ color = "#D9D9D9", className = "" }) => (
  <svg
    width="22"
    height="16"
    viewBox="0 0 22 16"
    fill="none"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.15137 16H0L16 0H21.1504L5.15137 16Z"
      fill={color} // Dynamically controlled
    />
  </svg>
);

export default HamburgerIcon;
