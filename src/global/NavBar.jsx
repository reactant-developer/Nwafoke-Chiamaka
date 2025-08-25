import { Link } from "react-router-dom";
import { NavMenu } from "../utils/data";
import DarkModeToggle from "../component/DarkModeToggle";

const NavBar = () => {
  return (
    <div className=" w-screen flex justify-center items-center dark:bg-[#444] dark:text-white border-b-[1px] border-[#004] shadow-lg">
      <div className="flex justify-between items-center p-4  w-[90%]">
        <div className="text-[#004] text-2xl font-bold cursor-pointer">
          <span>CHIAMAKA-NWAFOKE</span>
        </div>
        <div>
          {NavMenu?.map((navItem, navIdx) => (
            <Link
              to={navItem?.link}
              key={navIdx}
              className="m-6 text-[#004] font-semibold  hover:text-[#07c7f7] text-[18px] cursor-pointer ease-in duration-300"
            >
              {navItem?.name}
            </Link>
          ))}
        </div>
        <div>
          <DarkModeToggle />
        </div>
        <div>
          <button className="bg-white text-[18px] font-semibold px-4 py-2 rounded hover:text-[#fff] hover:bg-[#07c7f7] hover:scale-105 cursor-pointer ease-in duration-300">
            Hire Me
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
