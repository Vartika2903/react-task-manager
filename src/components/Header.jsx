import React from "react";
import { CgProfile } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";
import { IoMdMoon } from "react-icons/io";
import { MdWbSunny } from "react-icons/md";

function Header({ toggleTheme, isDark }) {
  return (
    <div className="w-full md:w-full lg:w-[60%]  m-auto flex justify-between py-4 px-2 items-center">
      <h1 className="text-[#00685f] dark:text-[#57f1db] font-bold text-[32px] ml-1">
        CalmFocus
      </h1>
      <div className="flex  gap-2 lg:gap-3  mr-1 lg:mr-2 p-3">
        <button
          onClick={toggleTheme}
          className="hover:bg-gray-300 dark:hover:bg-gray-600 p-1.5 rounded-2xl cursor-pointer"
        >
          {isDark ? (
            <span className="text-lg text-white">
              <MdWbSunny />
            </span>
          ) : (
            <span className="text-lg ">
              <IoMdMoon />
            </span>
          )}
        </button>
        {/* <button>
          <span className="text-lg dark:text-white">
            <IoSettingsOutline />
          </span>
        </button> */}
        <button className="hover:bg-gray-300 dark:hover:bg-gray-600 p-1.5 rounded-2xl">
          <span className="text-lg dark:text-white">
            <CgProfile />
          </span>
        </button>
      </div>
    </div>
  );
}

export default Header;
