"use client"

import data from "@/data.json"
import {useState} from "react";
import TechnologyNav from "@/components/technology-nav";


export default function TecnologyPage() {
    const [selected, setSelected ] = useState(0)
    const [fade, setFade] = useState(true)
    return (
        <main id="technology" className="min-h-screen px-6 pt-10 md:px-10 md:pt-20 font-serif text-white">
            <div className="mb-16 mt-20 font-serif">
                <h3 className="text-3xl text-white/100">
                    <span className="text-white/45 font-bold">03</span> SPACE LAUNCH 101
                </h3>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="text-white/70 leading-8 mt-5 mb-8 md:mb-0 flex justify-center md:block">
                    <TechnologyNav
                        selected={selected}
                        onSelect={(index) =>{
                            setFade(false)
                            setTimeout(() =>{
                                setSelected(index)
                                setFade(true)
                            }, 200)
                        }}
                    />
                </div>
                <div className="w-full md:w-1/2 max-w-md font-serif">
                    <p className="text-white/70 text-lg mb-4 tracking-wide">
                        THE TERMINOLOGY
                    </p>
                    <p className="text-white text-3xl mb-4">
                        {data.technology[selected].name}
                    </p>
                    <p className="text-white/70 leading-7 text-lg mb-6">
                        {data.technology[selected].description}
                    </p>
                </div>
                <div>
                    <img
                        key={selected}
                        src={data.technology[selected].images.portrait}
                        alt={data.technology[selected].name}
                        className={`w-64 h-64 mb-4 md:w-96 md:h-96  transition-all duration-500 ${fade ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                    />
                </div>
            </div>
        </main>
    )
}