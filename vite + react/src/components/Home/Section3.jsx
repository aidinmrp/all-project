import { useDispatch, useSelector } from "react-redux";
import { getPackage } from "../../redux/package/action";
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Section3 = () => {
  const { packages } = useSelector((state) => state.packagesReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPackage());
  }, [dispatch]);

  useEffect(() => {
      AOS.init({
        once: true,
        duration:800,
      });
    }, []);
  return (
    <section>
      <div className="container ">
        <div  className="text-center">
          <h1 className="text-3xl font-bold dark:text-white mb-6">
            لورم ایپسوم <span className="text-primary">متن ساختگی</span>
          </h1>
          <p className="text-gray-700 max-w-3/4 mx-auto  leading-8 mb-12 dark:text-white ">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </p>
        </div>
        <div className="grid max-w-6/12 mx-auto gap-8   md:grid-cols-2 md:max-w-9/12 lg:grid-cols-3 lg:max-w-10/12  ">

          {packages.map((packagee) =>
            (packagee.id - 2) % 3 === 0 ? (
              <div data-aos="flip-right" data-aos-delay  = '100'  key={packagee.id} className="bg-primary text-white border border-t-8 border-primary rounded-lg py-5 px-20 text-center ">
                <div className="py-5">
                  <h1 className="text-2xl font-bold mb-6">{packagee.name}</h1>
                  <p  className="font-bold">
                    <span>{packagee.price.toLocaleString()}</span> تومان
                  </p>
                  <p className="mt-4 font-bold ">{packagee.duration}</p>
                </div>
                <hr />
                <div className="space-y-4">
                  <p className="text-2xl font-bold mt-4">{packagee.title}</p>
                  <p>{packagee.dis1}</p>
                  <p>{packagee.dis2}</p>
                </div>
                <div className="mt-8">
                  <button className="btn btn-secondary text-black">خرید پکیج</button>
                </div>
              </div>
            ) : (
                <div data-aos="flip-right" data-aos-delay = '400' key={packagee.id} className="border border-t-8 border-primary rounded-lg py-5 px-20 text-center dark:bg-gray-800 dark:text-white ">
                <div className="py-5">
                  <h1 className="text-2xl font-bold mb-6">{packagee.name}</h1>
                  <p className="text-gray-700 font-bold dark:text-white">
                    <span>{packagee.price.toLocaleString()}</span> تومان
                  </p>
                  <p className="mt-4 font-bold text-gray-700  dark:text-white ">{packagee.duration}</p>
                </div>
                <hr />
                <div className="space-y-4">
                  <p className="text-2xl font-bold mt-4">{packagee.title}</p>
                  <p>{packagee.dis1}</p>
                  <p >{packagee.dis2}</p>
                </div>
                <div className="mt-8">
                  <button className="btn btn-primary ">خرید پکیج</button>
                </div>

              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
export default Section3;
