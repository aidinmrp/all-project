import Header from "@/components/header/Header";
import "./globals.css";
import ClientProvider from "@/components/libraries/ClientProvider";
import Toastify from "@/components/libraries/Toastify";
import NavBar from "@/components/nav/Navbar";
import { getFetch } from "@/utils/fetch";
import NextNprogress from "@/components/libraries/nextNprogress";
export default async function RootLayout({ children }) {
  const categoryList = await getFetch("/categories");

  return (
    <html lang="fa" dir="rtl" data-theme="dark">
      <head>
        <title>Loora</title>
      </head>
      <body className="bg-primary-light dark:bg-black-200 text-black dark:text-white text-sm">
        <NextNprogress>
          <ClientProvider>
            <Header categoryList={categoryList} />
            {children}
            <NavBar categoryList={categoryList} />
            <Toastify />
          </ClientProvider>
        </NextNprogress>
      </body>
    </html>
  );
}
