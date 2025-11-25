import React from "react";

type props = {
    title: string;
    list: string[];
}

export const CardHomePage: React.FC<props> = ({title, list}) => {
    return (
        <div className="bg-white opacity-90 rounded-2xl p-6 border border-cyan-400/30 shadow-cyan-400/30 shadow-lg">
            <h2 className="text-cyan-700 font-semibold text-lg mb-4">{title}</h2>
            <ul className="space-y-2 text-gray-800 text-sm">
                {list.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        </div>
    )
}