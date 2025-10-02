'use client';
import Link from "next/link";
import Category from "./Category";
import { CartIcon, CartIcon2, HomeIcon, HomeIconFill, UserIcon, UserIconFill } from "@/icons/Icons";
import { useState } from "react";

export default function NavBar ({categoryList }){
    const [hover , setHover] = useState(0)

    
    return(
        <div className=" h-17   fixed bottom-0 left-0 w-full lg:hidden z-10     ">
            <div className=" h-full bg-white  dark:bg-black-300    flex items-center justify-around container !p-0  cursor-pointer shadow  text-12px   "> 
            
                <button onMouseEnter={() => setHover(1)} onMouseLeave={() => setHover(0)} type="button" className='flex-col items-center justify-center flex gap-1.5   transition-primary w-full h-full  color-icon py-2.5   '>
                    {hover === 1 ? <HomeIconFill/> : <span  ><HomeIcon /></span>}
                    <Link  href={'/'} >خانه</Link>
                </button>
                
                <Category categoryList ={categoryList} hover ={hover} setHover={setHover}/>

                <button onMouseEnter={() => setHover(3)} onMouseLeave={() => setHover(0)} type="button" className="flex-col items-center justify-center flex gap-1.5  w-full  transition-primary dark:hover:bg-[#3b4048] color-icon py-2.5 ">
                    {hover === 3 ? <span className="scale-x-[-1]"><CartIcon2  /></span> : <span className="scale-x-[-1]"><CartIcon  /></span>}
                    <h2 >سبد خرید</h2>
                </button>

                <button onMouseEnter={() => setHover(4)} onMouseLeave={() => setHover(0)} type="button" className="flex-col items-center justify-center flex gap-1.5 w-full  transition-primary color-icon py-2.5 ">
                    {hover === 4 ? <UserIconFill/> : <UserIcon />}
                    <h2 >پروفایل</h2>
                </button>

            </div>
        </div>
    )
}