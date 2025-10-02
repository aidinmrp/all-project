'use client'
import FormContact from "@/components/contact/Form";
import dynamic from "next/dynamic";

export default function Contact(){

    const Map = dynamic(
        () => import('@/components/contact/Map'),
        { ssr: false }
    );
    return(
        <section>
            <div className="container">
                <div>
                    <h2 className="text-2xl  mt-6 mb-4 text-center">ارتباط با ما</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6  ">
                    <div className=" ">

                        <FormContact/>
                    </div>
                    <div className="  mt-10 mb-6 -z-10">
                      <Map />
                    </div>
                </div>
            </div>
        </section>
    )
}