"use client"

import data from "@/data.json"

type DestinationNavProps = {
    selected: number
    onSelect: (index: number) => void
}

export default function DestinationNav({ selected, onSelect }: DestinationNavProps) {
    return (
        <nav className="flex gap-8 mb-8 text-sm tracking-widest">
            {data.destinations.map((planet, index) => (
                <button
                    key={planet.name}
                    onClick={() => {
                        console.log("clicked", index)
                        onSelect(index)
                    }}
                    className={`pb-2 border-b-2 transition-all duration-200 hover:text-white hover:scale-110
                        ${index === selected
                        ? 'text-white border-white'
                        : 'text-white/50 border-transparent'
                    }`}
                >
                    {planet.name.toUpperCase()}
                </button>
            ))}
        </nav>
    )
}