import Hero from "@/components/main/Hero";
import MainCategory from "@/components/main/MainCategory";
import { getFetch } from "@/utils/fetch";


export default async function Home() {
   const herobanners = await getFetch("/heroes");
   const categoryList = await getFetch("/categories");
  return <>

    <Hero  herobanners = {herobanners}  />
    <MainCategory categoryList ={categoryList}/>
    <br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
  </>;
}
