
const Section6 = () =>{
    
    return(
        <footer className="bg-gray-100 dark:bg-gray-800">
        <div className="container  ">
            <div className="flex flex-col lg:flex-row items-center justify-between">
                <div  className="dark:text-white lg:ml-8">
                    <h1 className="text-2xl font-bold">Random.ir</h1>
                    <p className="mt-3 mb-6 text-gray-700 leading-8 dark:text-white ">
                        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                        چاپ و با استفاده از طراحان گرافیک است.
                    </p>
                    <div className="space-x-4">
                        <a href="#"><i className="fab fa-instagram text-4xl"></i></a>
                        <a href="#"><i className="fab fa-telegram-plane text-4xl"></i></a>
                        <a href="#"><i className="fab fa-facebook-square text-4xl"></i></a>
                        <a href="#"><i className="fab fa-linkedin-in text-4xl"></i></a>
                    </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-8 lg:mt-0 dark:text-white">
                    <div>
                        <h2 className="leading-10 font-bold border-b-2 border-primary mb-3">وبسایت</h2>
                        <ul className="space-y-3">
                            <li className="hover:text-primary"> <a href="#">صفحه اصلی</a></li>
                            <li className="hover:text-primary"> <a href="#">محصولات</a></li>
                            <li className="hover:text-primary"> <a href="#">درباره ما</a></li>
                            <li className="hover:text-primary"> <a href="#">تماس با ما</a></li>
                        </ul>
                    </div>
                    <div  >
                        <h2 className="leading-10 font-bold border-b-2 border-primary mb-3">محصولات</h2>
                        <ul className="space-y-3">
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم</a></li>
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم </a></li>
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم </a></li>
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم </a></li>
                        </ul>
                    </div>
                    <div >
                        <h2 className="leading-10 font-bold border-b-2 border-primary mb-3">لورم ایپسوم</h2>
                        <ul className="space-y-3">
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم</a></li>
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم </a></li>
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم </a></li>
                        <li className="hover:text-primary"> <a href="#">لورم ایپسوم </a></li>
                        </ul>
                    </div>
                    <div >
                        <h2 className="leading-10 font-bold border-b-2 border-primary mb-3">درباره ما</h2>
                        <ul className="space-y-3">
                        <li className="hover:text-primary"> <a href="#">صفحه اصلی</a></li>
                        <li className="hover:text-primary"> <a href="#">تماس با ما</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    )
}

export default Section6