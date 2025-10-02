import { CartSub11 , CartSub12 , CartSub13 , CartSub14  , LeftIcon, RightIcon } from "@/icons/Icons";

export default function CategorySubject({ category, openId, openDiv, setOpenDiv , }) {

  function closeDiv() {
    setOpenDiv(false);
  }

  const icons = {
    '11': CartSub11,
    '12': CartSub12,
    '13': CartSub13,
    '14': CartSub14,
  };

  return (
    <>
      {openId === category.id && openDiv  && (
      
      <div className="    w-full  bg-white  dark:bg-black-200  ">
         <div className="container">

          <div onClick={closeDiv} className=" py-4  bg-category  dark:bg-category-dark  rounded-lg flex items-center justify-between   relative   transition-primary  mb-6  ">
              <button className=" px-3 "  > <RightIcon/></button>
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg">
                {category.name}
              </span>

          </div>
          </div>


        <ul>
      {category.children.map(child => {
        const IconComponent = icons[child.icon]; 
              return (
                <div key={child.id} className="flex  items-center justify-between container !py-8 border-gray-300    dark:border-gray-600    transition-primary  border-b text-sm   ">
                <div  className="flex items-center gap-4 px-2.5 ">
                  {IconComponent && <IconComponent />}
                  <span >{child.name}</span>
                </div>
                <div className="px-2.5" ><LeftIcon/></div>
                
                </div>
              );
      }
      )}
    </ul>
      </div>

      )} 
    </>
  )
    
}

      //  {openId === category.id && openDiv && (
      //   <div className="absolute top-0 w-full   right-0 bg-white  dark:bg-black-200 h-full ">

          // <div className="container">

          // <div onClick={closeDiv} className=" py-4  bg-category  dark:bg-category-dark  rounded-lg flex items-center justify-between   relative   transition-primary  mb-6  ">
          //     <button className=" px-3 "  > <RightIcon/></button>
          //     <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg">
          //       {category.name}
          //     </span>

          // </div>
          // </div>

          // {subjects
          //   .filter(sub => sub.category_id === category.id)
          //   .map(sub => {
          //     const IconComponent = icons[sub.icon]; 
          //     return (
          //       <div key={sub.id} className="flex  items-center justify-between container !py-8 border-gray-300    dark:border-gray-600    transition-primary  border-b text-sm   ">
          //       <div  className="flex items-center gap-4 px-2.5 ">
          //         {IconComponent && <IconComponent />}
          //         <span >{sub.name}</span>
          //       </div>
          //       <div className="px-2.5" ><LeftIcon/></div>
                
          //       </div>
          //     );
          //   })}
            
      //   </div>
      // )} 