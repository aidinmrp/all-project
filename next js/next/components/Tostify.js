"use client";
import { ToastContainer, Bounce } from "react-toastify";

export default function Tostify() {
  return (
    <ToastContainer
      position="top-center"
      autoClose={2000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover ={false}
      theme="colored"
      transition={Bounce}
    />
  );
}
