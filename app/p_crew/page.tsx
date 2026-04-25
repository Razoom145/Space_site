"use client"

import data from "@/data.json"
import {useState} from "react";
import PeopleNav from "@/components/people-nav";

export default function Crew() {
    const [selected, setSelected] = useState(0)
    const [fade, setFade] = useState(true)
    return (
        <main id="people" className={"font-serif"}>
            <div className="min-h-screen px-6 pt-24  md:px-10 md:pt-32 pb-10 text-white">

                <div className="mb-16 mt-20 font-serif">
                    <h3 className="text-3xl text-white/100">
                        <span className="text-white/45 font-bold">02</span> MEET YOUR CREW
                    </h3>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="w-full md:w-1/2 max-w-md font-serif text-center md:text-left">
                        <h1 className="text-white/70 text-lg mb-4 tracking-wide">
                            {data.crew[selected].role}
                        </h1>
                        <p className="text-white text-3xl mb-4">
                            {data.crew[selected].name}
                        </p>

                        <div className="text-white/70 leading-7 text-lg">
                            {data.crew[selected].bio}
                            <PeopleNav
                                selected={selected}
                                onSelect={(index) =>{
                                    setFade(false)
                                    setTimeout(() => {
                                        setSelected(index)
                                        setFade(true)
                                    }, 200)
                                }}
                            />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                        key={selected}
                        src={data.crew[selected].images.png}
                        alt={data.crew[selected].name}
                        className={'w-64 h-64 md:w-96 md:h-96 transition-all duration-500' +
                            `${fade ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                        />
                    </div>
                </div>
            </div>
        </main>
    );
}