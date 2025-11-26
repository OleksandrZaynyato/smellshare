type props = {
    title: string,
    toxicity: number,
    rarity: number
}

export const CardSpecimen: React.FC<props> = ({title, toxicity, rarity}) => {
    return (
        <div
            className="bg-white opacity-90 border border-cyan-400  shadow-cyan-400/30  shadow-md p-5 rounded-xl hover:border-cyan-300 transition"
        >
            <h3 className="text-lg font-semibold text-cyan-700">{title}</h3>
            <p className="text-sm text-gray-800 mt-2">Toxicity: {toxicity}</p>
            <p className="text-sm text-gray-800">Rarity: {
                "★".repeat(rarity) + "☆".repeat(5 - rarity)
            }</p>
        </div>
    )
}