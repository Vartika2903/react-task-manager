import React from "react";
import TaskList from "./TaskList";

function FilterTasks({ activeFilter, setFilter }) {
  return (
    <div>
      <div className=" flex w-[90%] md:w-[80%] lg:w-[60%] m-auto rounded-2xl p-4 gap-3 mb-3 mt-3">
        <button
          className={`rounded-full py-1 px-5  text-white cursor-pointer
             hover:bg-teal-700
            ${activeFilter == "all" ? "bg-teal-700" : "bg-gray-400 dark:bg-gray-800"}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`rounded-full py-1 px-4  text-white cursor-pointer
            hover:bg-teal-700
            ${activeFilter == "active" ? "bg-teal-700" : "bg-gray-400 dark:bg-gray-800"}
            `}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={`rounded-full py-1 px-4  text-white cursor-pointer
             hover:bg-teal-700
            ${activeFilter == "completed" ? "bg-teal-700" : "bg-gray-400 dark:bg-gray-800"}
            `}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
    </div>
  );
}

export default FilterTasks;
