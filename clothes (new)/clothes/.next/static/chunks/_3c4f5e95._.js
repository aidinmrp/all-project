(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/utils/fetch.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getFetch": ()=>getFetch,
    "postFetch": ()=>postFetch
});
const getFetch = async (url)=>{
    const res = await fetch("http://localhost:8000/api".concat(url), {
        cache: "no-store",
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    });
    if (res.ok) {
        const data = await res.json();
        return data.data;
    // data داخل کل ابجکتی که بر میگردونه ی قسمت داره به نام
    } else {
        throw new Error("مشکل در دریافت کد : ".concat(res.status));
    }
};
const postFetch = async (url, body)=>{
    const res = await fetch("http://localhost:8000/api".concat(url), {
        cache: 'no-store',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(body)
    });
    return await res.json();
};
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/app/category/[type]/[sub]/page.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": ()=>SubCategoryPage
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$fetch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/fetch.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$icons$2f$Icons$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/icons/Icons.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
async function SubCategoryPage(param) {
    let { params } = param;
    _s();
    const { type, sub } = await params;
    const items = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$fetch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFetch"])("/categories")).flat();
    const mainCategory = items.find((cat)=>{
        var _cat_url;
        return ((_cat_url = cat.url) === null || _cat_url === void 0 ? void 0 : _cat_url.toLowerCase()) === type.toLowerCase();
    });
    if (!mainCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: "دسته اصلی پیدا نشد"
        }, void 0, false, {
            fileName: "[project]/app/category/[type]/[sub]/page.js",
            lineNumber: 20,
            columnNumber: 12
        }, this);
    }
    const selectedChild = mainCategory.children.find((child)=>{
        var _child_url;
        return ((_child_url = child.url) === null || _child_url === void 0 ? void 0 : _child_url.toLowerCase()) === sub.toLowerCase();
    });
    if (!selectedChild) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: "زیرمجموعه پیدا نشد"
        }, void 0, false, {
            fileName: "[project]/app/category/[type]/[sub]/page.js",
            lineNumber: 28,
            columnNumber: 12
        }, this);
    }
    const x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [containerWidth, setContainerWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [canGoLeft, setCanGoLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [canGoRight, setCanGoRight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const itemWidth = 176;
    const gap = 48;
    const sliderWidth = items.length * itemWidth + (items.length - 1) * gap;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SubCategoryPage.useEffect": ()=>{
            const unsubscribe = x.on("change", {
                "SubCategoryPage.useEffect.unsubscribe": (latest)=>{
                    setCanGoLeft(latest < 0);
                    setCanGoRight(latest > -(sliderWidth - containerWidth));
                }
            }["SubCategoryPage.useEffect.unsubscribe"]);
            return ({
                "SubCategoryPage.useEffect": ()=>unsubscribe()
            })["SubCategoryPage.useEffect"];
        }
    }["SubCategoryPage.useEffect"], [
        x,
        sliderWidth,
        containerWidth
    ]);
    // تابع برای محاسبه مقدار اولیه x (برای وسط‌چین کردن)
    const getInitialX = (containerW, sliderW)=>{
        if (sliderW < containerW) {
            return (containerW - sliderW) / 2;
        }
        return -(sliderW - containerW); // شروع از سمت راست
    };
    // مقدار اولیه x را تنظیم کن
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SubCategoryPage.useEffect": ()=>{
            if (containerRef.current) {
                const width = containerRef.current.offsetWidth;
                setContainerWidth(width);
                const initialX = getInitialX(width, sliderWidth);
                x.set(initialX);
                setCanGoLeft(sliderWidth > width);
                setCanGoRight(false);
            }
            const handleResize = {
                "SubCategoryPage.useEffect.handleResize": ()=>{
                    if (containerRef.current) {
                        const width = containerRef.current.offsetWidth;
                        setContainerWidth(width);
                        const initialX = getInitialX(width, sliderWidth);
                        x.set(initialX);
                        setCanGoLeft(sliderWidth > width);
                        setCanGoRight(false);
                    }
                }
            }["SubCategoryPage.useEffect.handleResize"];
            window.addEventListener("resize", handleResize);
            return ({
                "SubCategoryPage.useEffect": ()=>window.removeEventListener("resize", handleResize)
            })["SubCategoryPage.useEffect"];
        }
    }["SubCategoryPage.useEffect"], [
        sliderWidth
    ]);
    const slideLeft = ()=>{
        if (sliderWidth <= containerWidth) return; // اگر اسکرول لازم نیست، کاری نکن
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(x, Math.min(x.get() + 500, 0), {
            type: "spring",
            stiffness: 300,
            damping: 30
        });
    };
    const slideRight = ()=>{
        if (sliderWidth <= containerWidth) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(x, Math.max(x.get() - 500, -(sliderWidth - containerWidth)), {
            type: "spring",
            stiffness: 300,
            damping: 30
        });
    };
    // محدودیت درگ را هم باید اصلاح کنیم
    const dragConstraints = sliderWidth > containerWidth ? {
        left: -(sliderWidth - containerWidth),
        right: 0
    } // RTL
     : {
        left: 0,
        right: 0
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "container mt-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-yantramanav-bold mb-6 ",
                children: [
                    selectedChild.name,
                    " ",
                    mainCategory.name
                ]
            }, void 0, true, {
                fileName: "[project]/app/category/[type]/[sub]/page.js",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex items-center  ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    id: "slider",
                    ref: containerRef,
                    className: "relative w-full h-64 overflow-hidden select-none",
                    children: [
                        canGoLeft && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: slideLeft,
                            className: " hidden md:inline-block absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 transition-opacity z-30 hover:scale-110 hover:bg-black dark:bg-white/60 dark:hover:bg-white dark:text-black",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$icons$2f$Icons$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LeftIcon"], {}, void 0, false, {
                                fileName: "[project]/app/category/[type]/[sub]/page.js",
                                lineNumber: 128,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/category/[type]/[sub]/page.js",
                            lineNumber: 124,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "absolute left-0 top-0 flex  whitespace-nowrap  cursor-grab gap-12 ",
                            // gap  مهم
                            style: {
                                x,
                                width: sliderWidth
                            },
                            drag: sliderWidth > containerWidth ? "x" : false,
                            dragConstraints: dragConstraints,
                            dragElastic: 0.15,
                            children: items.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/category/".concat(category.url),
                                    draggable: false,
                                    onDragStart: (e)=>e.preventDefault(),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-center hover:bg-gray-300 dark:hover:bg-gray-700 rounded-lg transition-primary  ",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: " w-44 h-44 text-5xl inline-flex items-center justify-center cursor-pointer  ",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-40 w-40  ",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        alt: "Hero",
                                                        className: "object-cover w-full h-full rounded-lg md:rounded-full",
                                                        height: 50,
                                                        width: 1000,
                                                        src: "http://localhost:8000/storage/images/categories/".concat(category.image) || "",
                                                        onDragStart: (e)=>e.preventDefault()
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/category/[type]/[sub]/page.js",
                                                        lineNumber: 151,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/category/[type]/[sub]/page.js",
                                                    lineNumber: 150,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/category/[type]/[sub]/page.js",
                                                lineNumber: 148,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "mt-2 mb-2 text-xl ",
                                                children: category.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/category/[type]/[sub]/page.js",
                                                lineNumber: 161,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/category/[type]/[sub]/page.js",
                                        lineNumber: 147,
                                        columnNumber: 17
                                    }, this)
                                }, category.id, false, {
                                    fileName: "[project]/app/category/[type]/[sub]/page.js",
                                    lineNumber: 141,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/category/[type]/[sub]/page.js",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this),
                        canGoRight && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: slideRight,
                            className: "hidden md:inline-block absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 transition-opacity hover:scale-110 hover:bg-black dark:bg-white/60 dark:hover:bg-white dark:text-black ",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$icons$2f$Icons$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RightIcon"], {}, void 0, false, {
                                fileName: "[project]/app/category/[type]/[sub]/page.js",
                                lineNumber: 171,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/category/[type]/[sub]/page.js",
                            lineNumber: 167,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/category/[type]/[sub]/page.js",
                    lineNumber: 118,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/category/[type]/[sub]/page.js",
                lineNumber: 117,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/category/[type]/[sub]/page.js",
        lineNumber: 115,
        columnNumber: 5
    }, this);
} // <ul>
 //         {selectedChild.children.map((item) => (
 //           <li key={item.id}>{item.name}</li>
 //         ))}
 //       </ul>
_s(SubCategoryPage, "FeAdhHTvRCdVyehj6ImwwC+uykE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"]
    ];
});
_c = SubCategoryPage;
var _c;
__turbopack_context__.k.register(_c, "SubCategoryPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=_3c4f5e95._.js.map