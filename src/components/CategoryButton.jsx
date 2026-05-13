import React from "react";

function CategoryButton({ categoryName, onClick, activeCategory, color }) {
  const getCategoryStyles = (color, isActive) => {
    const styles = {
      blue: isActive
        ? "bg-blue-400 text-white"
        : "bg-blue-100 text-blue-700 hover:bg-blue-200",

      purple: isActive
        ? "bg-purple-400 text-white"
        : "bg-purple-100 text-purple-700 hover:bg-purple-200",

      green: isActive
        ? "bg-green-400 text-white"
        : "bg-green-100 text-green-700 hover:bg-green-200",

      orange: isActive
        ? "bg-orange-400 text-white"
        : "bg-orange-100 text-orange-700 hover:bg-orange-200",
    };

    return styles[color];
  };

  const isActive = activeCategory == categoryName;
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-sm font-medium
      transition-all duration-200 hover:scale-105 cursor-pointer
      ${getCategoryStyles(color, isActive)}`}
    >
      {categoryName}
    </button>
  );
}

export default CategoryButton;
