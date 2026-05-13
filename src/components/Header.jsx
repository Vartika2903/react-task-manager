import React from "react";
import { CgProfile } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";

function Header() {
  return (
    <div className="w-full md:w-full lg:w-[60%]  m-auto flex justify-between py-4 px-2 items-center">
      <h1 className="text-[#00685f] font-bold text-[32px] ml-1">CalmFocus</h1>
      <div className="flex  gap-2 lg:gap-3  mr-1 lg:mr-2 p-3">
        <button>
          <span className="text-lg">
            <IoSettingsOutline />
          </span>
        </button>
        <button>
          <span className="text-lg">
            <CgProfile />
          </span>
        </button>
      </div>
    </div>
  );
}

export default Header;
