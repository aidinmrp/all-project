import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useRef, useState } from "react";
import { setNav, setNavBars , setSystemMode  } from "../../redux/nav/action";
import { Link, NavLink } from "react-router-dom";


const Header = () => {
  const { isOpen ,isClickBars , systemValue } = useSelector((state) => state.navPosition);
  const dispatch = useDispatch();
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const timeoutIdRef = useRef(null);
  const [isClicked, setIsClicked] = useState(false);


  useEffect(() => {
    const defaulThem = systemValue
    const savedThem = localStorage.getItem('them');
    
    if (savedThem) {
      dispatch(setSystemMode(savedThem));
      document.documentElement.setAttribute("data-theme", savedThem);
    } else {
      dispatch(setSystemMode(defaulThem));
      document.documentElement.setAttribute("data-theme", defaulThem);
      localStorage.setItem('them', defaulThem);
    }
  }, [systemValue , dispatch]);
  
  
  const handleThem = () => {
    const newThem = systemValue === "dark" ? "light" : "dark";
    dispatch(setSystemMode(newThem));
    localStorage.setItem('them', newThem); 
    document.documentElement.setAttribute("data-theme", newThem);
  };





  const handleNavToggle = (e) => {
    e.preventDefault();
    if (isClicked) {
      dispatch(setNav(false));
      setIsClicked(false);
    } else {
      dispatch(setNav(true));
      setIsClicked(true);
    }
  };

  const handleMouseEnter = useCallback(() => {
    clearTimeout(timeoutIdRef.current);
    if (!isClicked) {
      dispatch(setNav(true));
    }
  }, [dispatch, isClicked]);

  const handleMouseLeave = () => {
    timeoutIdRef.current = setTimeout(() => {
      dispatch(setNav(false));
      setIsClicked(false);
    }, 500);
  };

  const handleClickOutside = useCallback(
    (e) => {
      //وقتی ارایه ای که ته گذاشتیم تغییر کنه  دوباره ساخته میشه

      if (!isOpen) return; // اگر منو بسته بود، هیچ کاری انجام نده
      if (
        isOpen &&
        !dropdownRef.current?.contains(e.target) &&
        // نباشه null وجود علامت سوال برای اینه که ببینه مقدار داخل اون
        !buttonRef.current?.contains(e.target)
        // بررسی می‌کند که آیا عنصر هدف (کلیک شده) داخل یک عنصر خاص است یا خیر. .contains(e.target)
        // مقدار فعلی یک رفرنس .current
        // اونو ذخیره نگه میداره خود دیو رو پس از اینکه بیای روش و خارج بشی از روش
      ) {
        dispatch(setNav(false));
      }
    },
    [isOpen, dispatch]
  );

  // قرار دارد یا نه. dropdownRef.current در داخل عنصر مرجع (e.target) بررسی می‌کند که آیا عنصر کلیک‌شده !dropdownRef.current?.contains(e.target) عبارت

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  // میشه از useCallback  استفاده هم نکرد
  // ولی این از  ایجاد تابع پس از هر رندر جلوگیری میکنه با کال بک

  ////////////// Mobile   //////////////
  const handleBars = () => {
    dispatch(setNavBars(!isClickBars));
  };

  const handleClose = () => {
    dispatch(setNavBars(false));
  };
  

  return (
    <header className=" fixed top-0 left-0 w-full shadow-lg z-50 bg-white dark:bg-gray-900">
      <div className="container  ">
        <nav className="flex justify-between items-center relative ">
          {/* desktop nav */}
          <div className="hidden md:flex items-center">
            <div className="ml-7">
              <button className="btn btn-primary">عضویت</button>
              <Link to={'/login'} className="btn btn-secondary mr-2 ">ورود</Link>
            </div>
            <div>
              <ul className="flex gap-7 dark:text-white">
                <li >
                  <NavLink className={navData => navData.isActive ? 'nav-item-active' : 'hover:text-indigo-600' }  to={'/'}>صفحه اصلی</NavLink>
                </li>
                <div>
                  <li >
                    <button
                      ref={buttonRef}
                      onClick={handleNavToggle}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="hover:text-indigo-600"
                      //زمانی اجرا میشه که موس از عنصر مشخص‌شده خارج بشه
                    >
                      محصولات
                      <i className="fas fa-chevron-down text-[0.7rem] mr-1.5"></i>
                    </button>
                  </li>
                  <div
                    ref={dropdownRef}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className={` z-10 absolute top-12 bg-white border border-gray-300 rounded-lg py-4 px-6 transition-all ${isOpen ? "block" : "hidden"} dark:bg-gray-800`}
                  >
                    <ul className="space-y-3">
                      <li className="hover:text-indigo-600">
                        <a href="#">لورم ایپسوم</a>
                      </li>
                      <li className="hover:text-indigo-600">
                        <a href="#">لورم ایپسوم متن</a>
                      </li>
                      <li className="hover:text-indigo-600">
                        <a href="#">لورم ایپسوم متن ساختگی</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <li >
                <NavLink className={navData => navData.isActive ? 'nav-item-active' : 'hover:text-indigo-600' }  to={'/posts'}>پست ها</NavLink>
                
                </li>
                <li >
                <NavLink className={navData => navData.isActive ? 'nav-item-active' : 'hover:text-indigo-600' }  to={'/about-us'}>درباره ما</NavLink>
                </li>
              </ul>
            </div>
          </div>

            {/* mobile nav */}
            <div className="md:hidden  ">
            <div onClick={handleBars}  className=" w-8 h-8 flex  items-center">
              <i className="fas fa-bars text-xl hover:text-gray-400 dark:text-white dark:hover:text-gray-500 px"></i>
            </div>

            <div
              className={`z-10 bg-white border border-gray-300 rounded-lg p-4 px-10 mt-1.5 absolute w-full ${isClickBars ? "block" : "hidden"} dark:bg-gray-800 `}
            >
              <div className="absolute">
                <i onClick={handleClose} className="fas fa-times text-xl dark:text-white p-4 hover:text-red-500"></i>
              </div>

              <ul className="flex flex-col gap-7 text-center dark:text-white  ">
                <li>
                  <Link to={'/'} onClick={() => dispatch(setNavBars(false))} className="hover:text-indigo-600 " >صفحه اصلی</Link>
                </li>
                <div>
                  <li >
                    <button  className="hover:text-indigo-600 " ref={buttonRef} onClick={handleNavToggle}>
                      محصولات
                      <i className="fas fa-chevron-down text-[0.7rem] mr-1.5"></i>
                    </button>
                  </li>
                  <div
                    ref={dropdownRef}
                    className={`   max-w-max mx-auto border border-gray-300 rounded-lg py-4 px-6 transition-all ${isOpen ? "block" : "hidden"}`}
                  >
                    <ul className="space-y-3 ">
                      <li className="hover:text-indigo-600">
                        <a href="#">لورم ایپسوم</a>
                      </li>
                      <li className="hover:text-indigo-600">
                        <a href="#">لورم ایپسوم متن</a>
                      </li>
                      <li className="hover:text-indigo-600">
                        <a href="#">لورم ایپسوم متن ساختگی</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <li>
                  <Link to={'/posts'} onClick={() => dispatch(setNavBars(false))} className="hover:text-indigo-600 " >پست ها</Link>
                </li>
                <li>
                  <Link to={'/about-us'} onClick={() => dispatch(setNavBars(false))} className="hover:text-indigo-600 " >درباره ما</Link>
                </li>
              </ul>
              <div className="flex flex-col gap-2 mt-5">
                <button className="btn btn-primary">عضویت</button>
                <button className="btn btn-secondary  ">ورود</button>
              </div>
            </div>
          </div> 
            


          {/* Logo  */}
          <div className="flex">
            <div>
            <button onClick={handleThem} className="btn btn-secondary leading-0 ml-4">
              <i className={`fas ${systemValue === "dark" ? "fa-sun" : "fa-moon" }`}></i>
            </button>
              
            </div>
            <Link to={'/'} className="text-2xl font-bold dark:text-white ">Random</Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
