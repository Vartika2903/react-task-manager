import React from "react";
import { BsTrash3 } from "react-icons/bs";
import { BsCheck } from "react-icons/bs";

function TaskCard({ task, deleteTask, completeTask }) {
  const categoryColors = {
    Personal: "bg-blue-100 text-blue-700",
    Learning: "bg-teal-100 text-teal-700",
    Work: "bg-purple-100 text-purple-700",
    Health: "bg-orange-100 text-orange-700",
  };
  return (
    // group lets chil elements react when the parent is hovered
    <div
      className="
      w-[90%]
      md:w-[80%]
      lg:w-[60%]
      m-auto
      mb-2
       group bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm 
 
  hover:-translate-y-1
  hover:scale-[1.0]
  hover:shadow-md"
    >
      <div className=" flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <button
            className="w-6 h-6 border-2 border-gray-500 rounded-md flex items-center justify-center cursor-pointer group-hover:border-teal-700 "
            onClick={() => completeTask(task.id)}
          >
            {task.completed && (
              <BsCheck className="bg-teal-700 text-white w-full h-full border-0" />
            )}
          </button>
          <div>
            <p
              className={`
          
          text-[15px]
          font-medium
          
          
          ${task.completed ? "text-gray-500 dark:text-gray-400 line-through opacity-80" : "text-gray-700 dark:text-white "}
            `}
            >
              {task.text}
            </p>
            <span
              className={`
      inline-block
      mt-1
      px-2
      py-0.5
      rounded-full
      text-xs
      font-medium

      ${categoryColors[task.category]}
    `}
            >
              {task.category}
            </span>
          </div>
        </div>

        <button
          className="opacity-0 group-hover:opacity-100 transition duration-400 dark:text-white dark:hover:text-red-400 hover:text-red-600 cursor-pointer"
          onClick={() => deleteTask(task.id)}
        >
          <BsTrash3 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
