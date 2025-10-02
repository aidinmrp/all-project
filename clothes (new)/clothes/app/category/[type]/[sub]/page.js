
import CategorySubList from "@/components/categories/CategorySubList";
import { getFetch } from "@/utils/fetch";

export default async function SubCategoryPage({ params }) {
  const { type, sub } = await params;  

  const items = (await getFetch("/categories")).flat();

  const mainCategory = items.find(
    (cat) => cat.url?.toLowerCase() === type.toLowerCase()
  );



  const selectedChild = mainCategory.children.find(
    (child) => child.url?.toLowerCase() === sub.toLowerCase()
  );
  




  

  return (
    <>

    <div className="container mt-4 ">
    <h1 className="text-2xl font-yantramanav-bold  ">{selectedChild.name}</h1>
    </div>
    <CategorySubList selectedChild ={selectedChild}/>
    </>
  );
}


