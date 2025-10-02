'use client'
import { useActionState, useEffect } from "react";
import SubmitButton from "./SubmitButton";
import { create } from "@/action/contact";
import { toast } from "react-toastify";

// هندلر برای رفتن به فیلد بعدی با Enter
const handleKeyDown = (e, nextId) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        const next = document.getElementById(nextId);
        next?.focus();
    }
}

export default function FormContact(){
    const [state , formAction]= useActionState(create , {})
    // state را به‌عنوان تابع پردازش فرم و {} را به‌عنوان مقدار اولیه create

   useEffect(() => {
        if (state?.status === 'success') {
            toast.success(state.message)
}

    }, [state])
    return(
        <form action={formAction}>
            <div className="flex flex-col gap-4 dark:text-white">
                <div>
                    <label htmlFor="name" className="block text-xl text-black dark:text-white ">نام :</label>
                    <input  type="text" id="name" name="name" placeholder="نام را وارد کنید" required
                            onKeyDown={(e) => handleKeyDown(e, 'email')} 
                            className="mt-1 p-1.5 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-xl text-black dark:text-white">ایمیل :</label>
                    <input  type="email" id="email" name="email" placeholder="ایمیل را وارد کنید" required
                            onKeyDown={(e) => handleKeyDown(e, 'subject')} 
                            className="mt-1 p-1.5 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label htmlFor="subject" className="block text-xl text-black dark:text-white">موضوع :</label>
                    <input  type="text" id="subject" name="subject" placeholder="موضوع درخواست را وارد کنید" required
                            onKeyDown={(e) => handleKeyDown(e, 'text')} 
                            className="mt-1 p-1.5 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label htmlFor="text" className="block text-xl text-black dark:text-white">متن :</label>
                    <textarea name="text" id="text" rows="4" placeholder="متن  ..." required
                        className="mt-1 p-1.5 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <SubmitButton title={'ثبت'}/>
            </div>
        </form>
    )
}
