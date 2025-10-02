'use client'
import { MoonIcon, SunIcon } from "@/icons/Icons";
import { setSystemMode } from "@/redux/nav/action";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ThemButton (){

  const { systemValue } = useSelector((state) => state.navPosition);
  const dispatch = useDispatch();

  useEffect(() => {
    const defaultTheme = systemValue;
    const savedTheme = localStorage.getItem("them");

    if (savedTheme) {
      dispatch(setSystemMode(savedTheme));
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      dispatch(setSystemMode(defaultTheme));
      document.documentElement.setAttribute("data-theme", defaultTheme);
      localStorage.setItem("them", defaultTheme);
    }
  }, [systemValue, dispatch]);

  const handleTheme = () => {
    const newTheme = systemValue === "dark" ? "light" : "dark";
    dispatch(setSystemMode(newTheme));
    localStorage.setItem("them", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };
  
    return(
        <div onClick={handleTheme} className="  rounded-full transition-colors duration-300 ease-in-out bg-[#e0e0e0]    dark:bg-[#4b4b4b]  ">
            <div className="flex items-center justify-between  w-18 relative ">
                 {systemValue === "dark" ? <div></div> : <span className="px-2.5 py-2 "><MoonIcon /></span>}
                 {systemValue === "dark" ? <span className="p-2.5"><SunIcon/></span> : <div></div>    }
               <div className={` absolute left-2.5 h-5 w-5 rounded-full bg-white  shadow-md transition-transform duration-500 ease-in-out ${systemValue === "dark" ? 'translate-x-8'  : 'translate-x-0 '}`}></div>

            </div>
        </div>
    )
}