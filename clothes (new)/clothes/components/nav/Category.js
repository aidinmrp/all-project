'use client';
import { useState } from "react";
import Search from "../header/Search";
import Image from "next/image";
import { CategoryIcon, CategoryIconFill, XIcon } from "@/icons/Icons";
import CategorySubject from "./CategorySubhect";

export default function Category({categoryList , hover , setHover}) {
    const items = categoryList.flat()
    

    
    const [open, setOpen] = useState(false);
    const [openId, setOpenId] = useState(null);
    const [openDiv, setOpenDiv] = useState(false);

    function handleCategory (){
        setOpen(prev => !prev)
    }

    function handleX (){
        setOpen(prev => !prev)
    }
    function handleToggle (id){
            if (openId === id) {
        setOpenDiv(prev => !prev)
    } else {
        setOpenId(id);  
        setOpenDiv(true)
    }
        
    }
    
    return(
    <>
        <button  onMouseEnter={() => setHover(2)} onMouseLeave={() => setHover(0)} onClick={handleCategory} type="button" className="flex flex-col gap-1.5 items-center justify-center  w-full transition-primary  dark:hover:bg-[#3b4048]  color-icon py-2.5">
            {hover === 2 ? <CategoryIconFill/> : <CategoryIcon />}
            <h2 >دسته بندی</h2>
        </button>
        

        <div>
            
        </div>
        <div
  className={`fixed top-0 bottom-17 w-full -z-10  bg-white dark:bg-black-200 cursor-default  
              transition-all duration-300 ease-in-out overflow-y-auto
              ${open ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none translate-y-0"}`}>


                <div className="sticky top-0 bg-white py-3 dark:bg-black-200 z-20    ">
                <div className="flex flex-row-reverse justify-center items-center container   gap-14  ">
                    <div className=" w-full ">
                        <Search />
                    </div>
                    <div onClick={handleX}  className="  w-10 h-10  flex items-center justify-center " >
                        <span  className="color-icon   " ><XIcon/></span>
                    </div>

                </div>
                </div>

                
                <div className="min-h-fit     ">

                <div className={openDiv ? '' : "   grid grid-cols-1 sm:grid-cols-2 gap-4   overflow-scroll container mb-3 "}>

                    
                        {items.map(category =>(
                    <div key={category.id} >
                         {openDiv === false &&( 
                             <div  onClick={() => handleToggle(category.id)} className={" flex justify-center items-center border-1 border-gray-300 dark:border-gray-700   bg-category h-28 dark:bg-category-dark px-14 py-6    rounded-md  transition-all duration-300 ease-in-out"}>
                            <h2 className="text-[20px] ">{category.name}</h2>

                        </div>)}
                        
                        <CategorySubject  openId ={openId} category ={category} openDiv ={openDiv} setOpenDiv  ={setOpenDiv} />                        
                    </div>
                    

                    ))}
                    
                    
                    
                </div>
                </div>
                </div>

  

        

    </>
    )
}