import { StarIcon } from "@/icons/Icons";
import Image from "next/image";

export default function ProductType() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:divide-x divide-gray-300 sm:border-b  border-gray-300  ">
      
    <div >
    <div className=" w-full h-fit   flex sm:flex-col sm:gap-4 sm:items-center  border-gray-300 pt-8 pb-4   sm:px-2.5 border-b  sm:border-b-0   ">
      <div className="relative h-30 w-30  sm:w-50 sm:h-50  rounded-lg bg flex-shrink-0  ">
        <Image
          className="object-cover rounded-lg"
          fill
          src={"/images/category/man.jpg"}
          alt="man"
        />
      </div>
      <div className="h-fit pt-2 pr-4 w-full ">
        <p className="text-12px pb-8">تیشرت زنانه</p>
        <div className="flex items-center justify-between  w-full">
          <p className="text-red-500 text-[10px]">
            تنها 2 عدد در انبار باقی مانده
          </p>
          <div className="flex items-center gap-2.5">
            <p className="text-12px leading-none ">4</p>
            <StarIcon />
          </div>
        </div>
        <div className="flex  pt-5  justify-between items-center  ">
          <p className="bg-red-600 text-white px-2.5  text-12px rounded-full ">
            7%
          </p>

          <p>260,000 تومان</p>
        </div>
        <div className="flex justify-between">
          <p></p>
          <p className="pl-9 text-12px text-gray-400 line-through pt-2">
            295,000
          </p>
        </div>
      </div>
    </div>
    </div>
    <div className="" >
    <div className=" w-full h-fit   flex sm:flex-col sm:gap-4 sm:items-center   border-gray-300 pt-8 pb-4  sm:px-2.5 border-b  sm:border-b-0   ">
      <div className="relative h-30 w-30  sm:w-50 sm:h-50  rounded-lg bg flex-shrink-0  ">
        <Image
          className="object-cover rounded-lg"
          fill
          src={"/images/category/man.jpg"}
          alt="man"
        />
      </div>
      <div className="h-fit pt-2 pr-4 w-full ">
        <p className="text-12px pb-8">تیشرت زنانه</p>
        <div className="flex items-center justify-between  w-full">
          <p className="text-red-500 text-[10px]">
            تنها 2 عدد در انبار باقی مانده
          </p>
          <div className="flex items-center gap-2.5">
            <p className="text-12px leading-none ">4</p>
            <StarIcon />
          </div>
        </div>
        <div className="flex  pt-5  justify-between items-center  ">
          <p className="bg-red-600 text-white px-2.5  text-12px rounded-full ">
            7%
          </p>

          <p>260,000 تومان</p>
        </div>
        <div className="flex justify-between">
          <p></p>
          <p className="pl-9 text-12px text-gray-400 line-through pt-2">
            295,000
          </p>
        </div>
      </div>
    </div>
    </div>



    </div>





  );
}
