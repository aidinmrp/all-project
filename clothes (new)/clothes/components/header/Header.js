'use client';
import Search from "./Search";
import Image from "next/image";
import Link from "next/link";
import ThemButton from "./ThemeButton";
import { useSelector } from "react-redux";
import { CartIcon, CartIcon2, LogInIcon } from "@/icons/Icons";
import CategoryPc from "./CategoryPc";

export default function Header({categoryList}) {
  const { systemValue } = useSelector((state) => state.navPosition);
  
  return (
    <div className="sticky top-0 z-10 shadow-md dark:bg-black-300 bg-white">
      <div className="container h-full lg:flex items-center justify-between">
        <div className="flex items-center gap-6   h-full w-full">
          <Link href={'/'}>
          <Image  priority src={systemValue === "dark" ? "/images/logo2.png" : "/images/logo.png"  } alt="لوگو" width={230} height={100} className="overflow-auto" />
          </Link>
          <Search />
        </div>

        <div className="hidden lg:flex items-center justify-end gap-6  h-full w-160 ">

          <ThemButton/>

          <Link href={'/login'}>
          <button  className=" btn btn-primary flex items-center gap-2  transition-primary    ">
            <span className="pl-2.5 py-1 scale-x-[-1] dark:text-white "><LogInIcon /></span>
            <span className="pl-2.5 dark:text-white font-iranSans-bold">ورود | ثبت نام</span>
          </button>
          </Link>
          
          <Link className="mr-8" href={'/cart'}>
            <button className="group dark:text-white   rounded-full p-1.5 transition-primary">
              <span className="block group-hover:hidden  scale-x-[-1]  ">
                <CartIcon />
              </span>
              <span className="hidden group-hover:block  scale-x-[-1] ">
                <CartIcon2  />
              </span>
              </button>
          </Link>
        </div>
        
        
      </div>
      <CategoryPc categoryList ={categoryList} />

      
    </div>
  );
}
