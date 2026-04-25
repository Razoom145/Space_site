"use client"

import data from "@/data.json"
type TechnologyNavProps = {
    selected: number
    onSelect: (index: number) => void
}

export default function TechnologyNav ({selected, onSelect}: TechnologyNavProps){

    return (
        <nav className="flex flex-col gap-3 h-16 w-16 rounded-full">
            {data.technology.map((technology, index) => (
                <button
                key={technology.name}
                onClick={() => {
                    console.log("clicked", index)
                    onSelect(index)
                }}
                className={` w-16 h-16 flex items-center justify-center rounded-full border text-lg transition-all duration-200  hover:text-white hover:scale-110
                        ${index === selected
                    ? 'text-white border-white'
                    : 'text-white/50 border-transparent'
                }`}
                >
                    {index + 1}
                </button>
            ))}
        </nav>
    )
}