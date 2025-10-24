import React from "react";

const RoleBadge = ({ role }) => {
  const cleanRole = role?.toLowerCase().trim();

  let styles = {
    backgroundColor: "#f3f4f6", // Default light gray
    color: "#1f2937", // Dark gray text
  };

  if (cleanRole === "admin") {
    styles = {
      backgroundColor: "#d1fae5", // Light green for Admin
      color: "#065f46",
    };
  } else if (cleanRole === "co-ordinator") {
    styles = {
      backgroundColor: "#FEEFE6", // <-- your color
      color: "#C2410C", // Deep orange text for contrast
    };
  }

  return (
    <span
      style={styles}
      className="text-xs font-medium px-2.5 py-0.5 rounded-full"
    >
      {role}
    </span>
  );
};

export default RoleBadge;
