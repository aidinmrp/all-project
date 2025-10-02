'use client'
import { useFormStatus } from "react-dom";

export default function SubmitButton({title}) {
  const { pending } = useFormStatus();

  return(
    <button disabled ={pending} type="submit"  className={pending ? " btn btn-primary flex transition-primary w-20 dark:text-white  " : ' btn btn-primary  transition-primary w-20 dark:text-white '}>
      {title}
      {pending &&  <div className="mr-3 h-4 w-4 border-2 border-t-gray-300 border-r-gray-300 border-white rounded-full animate-spin"></div>}
    </button>
   
    
  ) 
}
