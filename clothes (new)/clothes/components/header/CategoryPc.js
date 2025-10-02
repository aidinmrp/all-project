'use client'
import {  LeftIconWithoutSize, NavIcon } from "@/icons/Icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function CategoryPc2({ categoryList }){
    const categories = categoryList.flat()
    const [open, setOpen] = useState(false)
    const [hoveredCategory, setHoveredCategory] = useState();
    const pathName = usePathname()

  function handleMouseEnter() {
  setOpen(true);
  if (!hoveredCategory) {
    setHoveredCategory(categories[0]);
  }
  }

  function handleMouseLeave() {
    setOpen(false);
  }


    
    return(
        <div className="container !pb-0   hidden lg:flex    ">
    
        <div    >
        <ul className="flex  ">

        <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} 
            className={`flex items-center justify-center border-b-2 relative font-iranSans-medium pb-2 
  ${open ? "border-b-red-400" : "border-b-transparent hover:border-b-red-400"} 
  transition-colors duration-300`}
            >
                <span className="pl-2.5"><NavIcon /></span>
                <h1 className="cursor-pointer pl-3">دسته بندی</h1>
        </li>
        
        <li className={pathName === '/contact-us' && open === false ? "   hover:border-b-red-400 border-b-2 border-transparent hover:border-b-2 font-iranSans-medium  flex items-center pb-2  active-nav px-2.5 " : "   hover:border-b-red-400 border-b-2 border-transparent hover:border-b-2 font-iranSans-medium  flex items-center pb-2 transition-colors duration-300 px-3  "}>
            <Link href={"/contact-us"}>ارتباط با ما</Link>
        </li>
        </ul>

        <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}  className={`bg-white dark:bg-[#3C3C3C] h-90 absolute flex justify-between rounded-b-xl origin-top transition-all duration-300 ${open ? " opacity-100" : " opacity-0 pointer-events-none"}`}
        style={{ boxShadow: "0 0 10px rgba(0,0,0,0.15)" }}
>

            <div className=" w-50 h-full overflow-scroll text-center bg-gray-200 dark:bg-[#5E5E5E] rounded-br-xl font-iranSans-medium   ">
                {categories.map(category => (
                    <div key={category.id} onMouseEnter={() => setHoveredCategory(category)} className={`w-full py-4  transition-primary ${
                    hoveredCategory?.id === category.id ? "bg-primary-hover dark:bg-accent" : ""}`}  >{category.name}</div>
                ))}
            </div>



            {hoveredCategory && (
              
            <div className="   h-full overflow-scroll w-fit pt-4    ">
                <div className="flex items-center px-5  pb-2.5 text-blue-600 dark:text-blue-300">
                    <p >همه کالا های {hoveredCategory.name}</p>
                     <span className="w-4 h-4 mr-1.5 " ><LeftIconWithoutSize  /></span>
                </div>


                

                <div className="flex flex-wrap max-w-[768px]   p-2.5 gap-y-10">
                {hoveredCategory.children?.map(child =>(
               <div key={child.id} className=" w-64 flex-1/3  px-2.5 " > 
                <div className="flex  items-center  hover:text-red-600 py-4  ">
                    <div className="w-0.5 h-4 ml-2.5 bg-red-600 "></div>
                    <div className="  font-iranSans-bold">{child.name}</div>
                    <span className="w-4 h-4 mr-1.5 " ><LeftIconWithoutSize  /></span>
                </div>
                <div className="flex flex-col text-12px">
                    {child.children?.map(leaf => (

                    <span key={leaf.id} className=" py-2.5 hover:text-red-600" >{leaf.name}</span>
                    ))}
                    
                </div>
               </div>


                ))}
                </div>
            </div>
            )}
            


            
        </div>

        
        </div>
        
        
        </div>
    )
}