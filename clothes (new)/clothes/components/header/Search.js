'use client'
import { SearchIcon } from "@/icons/Icons";
import { MagnifyingGlass } from "phosphor-react";
export default function Search () {
    return(
        <div className="flex items-center w-full h-10 md:h-11    bg-gray-200 dark:bg-primary-gray rounded-md   cursor-default px-5    ">
          <div className=" text-gray-500 dark:text-gray-200   pointer-events-none    h-full flex items-center justify-center pl-2.5">
            <SearchIcon />
          </div>
          <input
            type="text" placeholder="جستجو" className="bg-transparent outline-none text-sm  text-gray-700 dark:text-gray-200 w-full placeholder-gray-500 dark:placeholder-gray-200  focus:placeholder-transparent cursor-default  "
          />
        </div>
    )
}