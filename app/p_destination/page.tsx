"use client"
import { useState } from "react"
import data from "@/data.json"
import DestinationNav from "@/components/planets-nav"

export default function Destination() {
    const [selected, setSelected] = useState(0)
    const [fade, setFade] = useState(true)

    return (
        <main id="planet" className=" min-h-screen px-6 pt-10  md:px-10 md:pt-20 text-white font-serif">

            <div className="mb-16 mt-20 font-serif">
                <h3 className="text-3xl text-white/100">
                    <span className="text-white/45 font-bold">01</span> PICK YOUR DESTINATION
                </h3>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-10">

                {/* IMAGE */}
                <div className="w-full md:w-1/2 max-w-md text-center md:text-left">
                    <img
                        key={selected}
                        src={data.destinations[selected].images.png}
                        alt={data.destinations[selected].name}
                        className={`w-64 h-64   md:w-96 md:h-96 transition-all duration-500 ${
                            fade ? "opacity-100 scale-100" : "opacity-0 scale-95"
                        }`}
                    />
                </div>

                {/* TEXT */}
                <div className="w-full md:w-1/2 max-w-md">

                    {/* NAV */}
                    <DestinationNav
                        selected={selected}
                        onSelect={(index) => {
                            setFade(false)
                            setTimeout(() => {
                                setSelected(index)
                                setFade(true)
                            }, 200)
                        }}
                    />

                    <h1 className="text-6xl mb-4">
                        {data.destinations[selected].name}
                    </h1>

                    <p className="text-white/70 leading-7 text-lg mb-6">
                        {data.destinations[selected].description}
                    </p>

                    <hr className="border-white/20 mb-8" />

                    <div className="grid mb-4 grid-cols-2 gap-8 text-sm tracking-wide text-white/70">
                        <p>
                            AVG. DISTANCE <br />
                            <span className="text-2xl font-serif">
                                {data.destinations[selected].distance}
                            </span>
                        </p>

                        <p>
                            EST. TRAVEL TIME <br />
                            <span className="text-2xl font-serif">
                                {data.destinations[selected].travel}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    )
}