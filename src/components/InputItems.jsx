import React from "react";
import CategoryButton from "./CategoryButton";

function InputItems({
  input,
  setInput,
  addTask,
  setCategory,
  category,
  categories,
}) {
  return (
    <div className="w-[90%] md:w-[80%] lg:w-[60%] m-auto bg-white dark:dark:bg-gray-800 mb-3 p-5 rounded-2xl ">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="bg-[#f1f5f9] p-5 w-full rounded-2xl mb-4 dark:bg-gray-700 dark:text-white "
        type="text"
        placeholder="What need to be done?"
      />
      {/* Category section */}
      <div className="flex gap-3 mb-3 flex-wrap">
        <span className="text-sm text-gray-800 dark:text-white">Category:</span>

        {categories.map((cat, index) => (
          <CategoryButton
            key={index}
            categoryName={cat.name}
            color={cat.color}
            onClick={() => {
              if (input.trim() == "") return;
              setCategory(cat.name);
            }}
            activeCategory={category}
          />
        ))}
      </div>

      {/* Priority section */}
      <div className="flex justify-between ">
        {/* <div className="flex gap-2">
          <span className="text-sm text-gray-800">Priority</span>
          <button className="px-3 py-1 rounded-full text-sm font-medium bg-rose-100 text-rose-700">
            High
          </button>

          <button className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">
            Medium
          </button>
          <button className="px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-700">
            Low
          </button>
        </div> */}
        <button
          className="bg-[#00685f] dark:bg-[#57f1db] text-white  px-3 py-1 rounded-xl dark:text-black"
          onClick={addTask}
        >
          Add Task
        </button>
      </div>
    </div>
  );
}

export default InputItems;
