import React from "react";

function ProgressSection({
  user,
  bgcolor,
  progress,
  totalTasks,
  completedTask,
}) {
  const getProgressColor = (progress) => {
    if (progress < 30) return "red";
    if (progress < 60) return "green";
    return "orange";
  };

  const containerStyle = {
    height: 10,
    width: "100%",
    backgroundColor: "#e0e0de",
    borderRadius: 50,
  };

  const fillerStyle = {
    height: "100%",
    width: `${progress}%`,
    backgroundColor: getProgressColor(progress),
    borderRadius: "inherit",
    textAlign: "right",
  };

  return (
    <div className="  w-full md:w-full lg:w-[60%] m-auto  p-4">
      <div className="flex justify-between item-center relative">
        <div>
          <h2 className="text-xl font-bold dark:text-white">Hello,{user}</h2>
          <p className="mb-2 text-sm text-gray-700 dark:text-white">
            You've completed {completedTask} of {totalTasks} tasks today.
          </p>
        </div>
        <span className="absolute bottom-0 right-0 dark:text-white">
          {progress}%
        </span>
      </div>
      <div>
        <div style={containerStyle}>
          <div style={fillerStyle}></div>
        </div>
      </div>
    </div>
  );
}

export default ProgressSection;
