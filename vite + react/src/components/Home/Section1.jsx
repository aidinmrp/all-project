import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
const Section1 = () => {
    useEffect(() => {
        AOS.init({ duration: 800, once: true });
      }, []);
    return(
        <section >
            <div className="container mt-15 lg:mt-8 md:mt-25">
                <div data-aos="fade-up"  className="flex flex-col gap-x-24 lg:flex-row   items-center  mt-8 md:mt-0">
                    <div>
                        <h1 className="text-3xl font-bold dark:text-white">لورم ایپسوم  <span className="text-primary">متن ساختگی</span></h1>
                        <p className="text-gray-700 text-justify leading-8 mb-6 dark:text-white " >لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.</p>
                        <button className="btn btn-primary">لورم ایپسوم متن</button>
                        <button className="btn btn-secondary mr-2">لورم ایپسوم</button>
                    </div>
                    <img data-aos="fade-up" src="/images/img_1.png" alt="" />
                </div>
            </div>
            
        </section>
    )  
}

export default Section1