module.exports = {

"[project]/.next-internal/server/app/category/[type]/[sub]/page/actions.js [app-rsc] (server actions loader, ecmascript)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
}}),
"[project]/app/layout.js [app-rsc] (ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.js [app-rsc] (ecmascript)"));
}),
"[project]/app/category/[type]/[sub]/page.js [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>SubCategoryPage
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$fetch$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/fetch.js [app-rsc] (ecmascript)");
;
;
async function SubCategoryPage({ params }) {
    const { type, sub } = await params;
    const items = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$fetch$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFetch"])("/categories")).flat();
    const mainCategory = items.find((cat)=>cat.url?.toLowerCase() === type.toLowerCase());
    if (!mainCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: "دسته اصلی پیدا نشد"
        }, void 0, false, {
            fileName: "[project]/app/category/[type]/[sub]/page.js",
            lineNumber: 14,
            columnNumber: 12
        }, this);
    }
    const selectedChild = mainCategory.children.find((child)=>child.url?.toLowerCase() === sub.toLowerCase());
    if (!selectedChild) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: "زیرمجموعه پیدا نشد"
        }, void 0, false, {
            fileName: "[project]/app/category/[type]/[sub]/page.js",
            lineNumber: 22,
            columnNumber: 12
        }, this);
    }
    return catelii;
}
{} // <ul>
 //         {selectedChild.children.map((item) => (
 //           <li key={item.id}>{item.name}</li>
 //         ))}
 //       </ul>
}),
"[project]/app/category/[type]/[sub]/page.js [app-rsc] (ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/category/[type]/[sub]/page.js [app-rsc] (ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__cd051ae7._.js.map