"use client"
import data from "@/data.json"

type PeopleNavProps = {
    selected: number
    onSelect: (index: number) => void
}

export default function PeopleNav({selected, onSelect}: PeopleNavProps) {
    return (
        <nav>
            {data.crew.map((people, index) => (
                <button
                key={people.name}
                onClick={() => {
                    console.log("clicked", index)
                    onSelect(index)
                }}
                className={` text-5xl transition-all duration-200 hover:text-white hover:scale-110
                        ${index === selected
                    ? 'text-white border-white'
                    : 'text-white/50 border-transparent'
                }`}
                >•
                </button>
            ))}
        </nav>
    )
}