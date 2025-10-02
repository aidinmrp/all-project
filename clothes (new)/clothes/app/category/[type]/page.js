
import ProductType from "@/components/products/ProductType";
import { getFetch } from "@/utils/fetch";
import Image from "next/image";
import Link from "next/link";

export default async function CategoryLists({ params }) {
  const { type } = await params; 

  const items = (await getFetch("/categories")).flat();

  const selectedCategory =items.find(
    (cat) => cat.url?.toLowerCase() === type.toLowerCase()
  );
   if (!selectedCategory) {
    return <div>دسته پیدا نشد</div>;
  }
  return (
  

    <div className="container mt-4">
      <h1 className="text-2xl font-yantramanav-bold mb-6 ">{selectedCategory.name}</h1>
       <div className="grid grid-cols-3 md:grid-cols-4   justify-items-center  ">
        {selectedCategory.children.map(child => (
         <Link href={`/category/${selectedCategory.url}/${child.url}`}  key={child.id} className=" w-full h-fit md:hover:bg-gray-300 rounded-lg px-2 py-3 transition-primary  ">
          <div className="w-full h-20 sm:h-35 md:h-40  lg:h-45    relative ">
          <Image fill className="object-cover rounded-lg " alt={child.name} src={`http://localhost:8000/storage/images/categories/${selectedCategory.url}/${child.image}`}/>
          </div>
          <p className="text-center pt-3  lg:text-xl  ">{child.name}</p>
        </Link> 
      ))}
        
      </div>





      <div className="mb-20 mt-16 ">

     <ProductType/>

      </div>
    </div>
  );
}




