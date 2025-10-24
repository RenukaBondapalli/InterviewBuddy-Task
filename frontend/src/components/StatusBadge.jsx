import React from 'react';

/**
 * A reusable component to display a colored status badge.
 * @param {string} status - Can be "Active", "Blocked", or "Inactive"
 */
const StatusBadge = ({ status }) => {
  const baseClasses = "inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full";

  const statusStyles = {
    Active: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      dot: 'bg-green-500',
    },
    Blocked: {
      bg: 'bg-red-100',
      text: 'text-red-800',
      dot: 'bg-red-500',
    },
    Inactive: {
      bg: 'bg-gray-100',
      text: 'text-gray-800',
      dot: 'bg-gray-500',
    },
  };

  const styles = statusStyles[status] || statusStyles.Inactive;

  return (
    <span className={`${baseClasses} ${styles.bg} ${styles.text}`}>
      <span className={`w-2 h-2 mr-1 rounded-full ${styles.dot}`}></span>
      {status}
    </span>
  );
};

export default StatusBadge;