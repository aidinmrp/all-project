"use client";
import { motion, useMotionValue, animate } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { LeftIcon, RightIcon } from "@/icons/Icons";

export default function MainCategory({ categoryList }) {
  const items = categoryList.flat();

  const x = useMotionValue(0);
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [canGoLeft, setCanGoLeft] = useState(false);
  const [canGoRight, setCanGoRight] = useState(true);

  const itemWidth = 176;
  const gap = 48;
  const sliderWidth = items.length * itemWidth + (items.length - 1) * gap;

  useEffect(() => {
    const unsubscribe = x.on("change", (latest) => {
      setCanGoLeft(latest < 0);
      setCanGoRight(latest > -(sliderWidth - containerWidth));
    });
    return () => unsubscribe();
  }, [x, sliderWidth, containerWidth]);

  // تابع برای محاسبه مقدار اولیه x (برای وسط‌چین کردن)
 const getInitialX = (containerW, sliderW) => {
  if (sliderW < containerW) {
    return (containerW - sliderW) / 2;
  }
  return -(sliderW - containerW); // شروع از سمت راست
};


  // مقدار اولیه x را تنظیم کن
  useEffect(() => {
  if (containerRef.current) {
    const width = containerRef.current.offsetWidth;
    setContainerWidth(width);
    const initialX = getInitialX(width, sliderWidth);
    x.set(initialX);

    setCanGoLeft(sliderWidth > width);
    setCanGoRight(false);
  }

  const handleResize = () => {
    if (containerRef.current) {
      const width = containerRef.current.offsetWidth;
      setContainerWidth(width);
      const initialX = getInitialX(width, sliderWidth);
      x.set(initialX);

      setCanGoLeft(sliderWidth > width);
      setCanGoRight(false);
    }
  };

  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, [sliderWidth]);


  const slideLeft = () => {
    if (sliderWidth <= containerWidth) return; // اگر اسکرول لازم نیست، کاری نکن
    animate(x, Math.min(x.get() + 500, 0), {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  };
  const slideRight = () => {
    if (sliderWidth <= containerWidth) return;
    animate(x, Math.max(x.get() - 500, -(sliderWidth - containerWidth)), {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  };

  // محدودیت درگ را هم باید اصلاح کنیم
  const dragConstraints =
  sliderWidth > containerWidth
    ? { left: -(sliderWidth - containerWidth), right: 0 } // RTL
    : { left: 0, right: 0 };


  return (
    <div className="container mt-15 dark:text-white">
      <h1 className="text-2xl font-yantramanav-bold mb-6 ">دسته بندی</h1>
      <div className="relative flex items-center  ">
        <div
          id="slider"
          ref={containerRef}
          className="relative w-full h-64 overflow-hidden select-none"
        >
          {canGoLeft && (
            <button
              onClick={slideLeft}
              className=" hidden md:inline-block absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 transition-opacity z-30 hover:scale-110 hover:bg-black dark:bg-white/60 dark:hover:bg-white dark:text-black"
            >
              <LeftIcon />
            </button>
          )}

          <motion.div
            className="absolute left-0 top-0 flex  whitespace-nowrap  cursor-grab gap-12 "
            // gap  مهم
            style={{ x, width: sliderWidth }}
            drag={sliderWidth > containerWidth ? "x" : false}
            dragConstraints={dragConstraints}
            dragElastic={0.15}
          >
            {items.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.url}`}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
              >
                <div className="flex flex-col items-center hover:bg-gray-300 dark:hover:bg-gray-700 rounded-lg transition-primary  ">
                  <div className=" w-44 h-44 text-5xl inline-flex items-center justify-center cursor-pointer  ">
                    {/* w بالا مهمه */}
                    <div className="h-40 w-40  ">
                      <Image
                        alt="Hero"
                        className="object-cover w-full h-full rounded-lg md:rounded-full"
                        height={50}
                        width={1000}
                        src={`http://localhost:8000/storage/images/categories/${category.image}` || ""}
                        onDragStart={(e) => e.preventDefault()}
                      />
                    </div>
                  </div>
                  <h2 className="mt-2 mb-2 text-xl ">{category.name}</h2>
                </div>
              </Link>
            ))}
          </motion.div>
          {canGoRight && (
            <button
              onClick={slideRight}
              className="hidden md:inline-block absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 transition-opacity hover:scale-110 hover:bg-black dark:bg-white/60 dark:hover:bg-white dark:text-black "
            >
              <RightIcon />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
