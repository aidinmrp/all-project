"use client";
import { useFormStatus } from "react-dom";

export default function SubmitBtton({ title }) {
  const { pending } = useFormStatus();
  // pending:  در حال انتظار برای ارسال اطلاعات
  return (
    <button disabled={pending} type="submit" className="btn btn-primary">
      {title}
      {pending && (
        <div className="spinner-border spinner-border-sm ms-2 "></div>
      )}
    </button>
  );
}
