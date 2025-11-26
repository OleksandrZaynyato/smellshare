import React from "react";
import {GetPopular} from "@/types/smells";

type props = {
    title: string;
    list: GetPopular[];
    showIndex?: boolean;
}

export const CardHomePage: React.FC<props> = ({title, list, showIndex}) => {
    return (
        <div className="bg-white opacity-90 rounded-2xl p-6 border border-cyan-400/30 shadow-cyan-400/30 shadow-lg cursor-pointer">
            <h2 className="text-cyan-700 font-semibold text-lg mb-4">{title}</h2>
            <ul className="space-y-2 text-gray-800 text-sm">
                {list.slice(0, 3).map((item, index) => (
                    <li key={index}>
                        {showIndex && <>#{index} </>}
                        {item.smellType}
                    </li>
                ))}
            </ul>
        </div>
    )
}