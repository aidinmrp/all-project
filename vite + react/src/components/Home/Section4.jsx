import { useState } from "react";

const Section4 = () => {
  
  const [Category, setCategory] = useState("nature");
  const images = {
    nature: [
      "images/nature/img_1.jpg",
      "images/nature/img_2.jpg",
      "images/nature/img_3.jpg",
      "images/nature/img_4.jpg",
    ],
    technology: [
      "images/technology/img_1.jpg",
      "images/technology/img_2.jpg",
      "images/technology/img_3.jpg",
      "images/technology/img_4.jpg",
    ],
    travel: [
      "images/travel/img_1.jpg",
      "images/travel/img_2.jpg",
      "images/travel/img_3.jpg",
      "images/travel/img_4.jpg",
    ],

  };
  const getImage = () => {
    if (Category === "all") {
      return [...images.nature, ...images.technology, ...images.travel];
    }
  };





  return (
    <section>
      <div className="container lg:w-4/5  mt-12 px-10 lg:px-20 ">
        <div  className="text-center">
          <h1 className="text-3xl font-bold dark:text-white mb-6">
            لورم ایپسوم <span className="text-primary">متن ساختگی</span>
          </h1>
          <p className="text-gray-700 max-w-3/4 mx-auto  leading-8 mb-12 dark:text-white ">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </p>
        </div>

        <div >
          <ul className="flex justify-center gap-4 mb-10 dark:text-white">
            <li
              className={`cursor-pointer ${Category === "nature" ? "nav-item-active" : "hover:text-primary"}`}
              onClick={() => setCategory("nature")}
            >
              طبیعت
            </li>
            <li
              className={`cursor-pointer ${Category === "technology" ? "nav-item-active" : "hover:text-primary"}`}
              onClick={() => setCategory("technology")}
            >
              تکنولوژی
            </li>
            <li
              className={`cursor-pointer ${Category === "travel" ? "nav-item-active" : "hover:text-primary"}`}
              onClick={() => setCategory("travel")}
            >
              سفر
            </li>
            <li
              className={`cursor-pointer ${Category === "all" ? "nav-item-active" : "hover:text-primary"}`}
              onClick={() => setCategory("all") }
            >
              همه
            </li>
          </ul>

          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {(Category === "all" ? getImage() : images[Category] || []).map((image, index) => (
                  <img key={index} src={image} alt="" className="rounded-lg" />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section4;
