
"use client"

import { useState } from "react"

export default function Navbar() {
    const [open, setOpen] = useState(false)
    return (
        <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 md:justify-end bg-black/20 backdrop-blur-xl border-b border-white/10 text-white z-50">

            <div className="text-sm font-bold md:hidden">
                MENU
            </div>

            <button
                className="md:hidden text-white text-2xl"
                onClick={() => setOpen(!open)}
            >
                ☰
            </button>

            <div className="hidden md:flex gap-8">
                <a href={"/"}>00 Home</a>
                <a href={"p_destination"}>01 Destination</a>
                <a href={"p_crew"}>02 Crew</a>
                <a href={"p_technology"}>03 Technology</a>
            </div>

            {open && (
                <div className="absolute top-16 left-0 w-full bg-black/90 flex flex-col items-start gap-6 p-6 md:hidden">
                    <a onClick={() => setOpen(false)} href={"/"}>00 Home</a>
                    <a onClick={() => setOpen(false)} href={"p_destination"}>01 Destination</a>
                    <a onClick={() => setOpen(false)} href={"p_crew"}>02 Crew</a>
                    <a onClick={() => setOpen(false)} href={"p_technology"}>03 Technology</a>
                </div>
            )}
        </nav>
    )
}