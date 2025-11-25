
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import {CardHomePage} from "@/components/ui/CardHomePage";
import {CardSpecimen} from "@/components/ui/CardSpecimen";
import {CardInput} from "@/components/ui/CardInput";

export default function Home() {

    return (
        <main className="relative min-h-screen bg-black text-white p-8 overflow-hidden">
            {/* Background Image */}
            <Image
                src="/LabXchange.png"//grayLibrary.svg
                alt="Lab Background"
                fill
                className="object-cover opacity-90 pointer-events-none select-none"
            />

            {/* Page Content */}
            <div className="relative space-y-12 max-w-6xl mx-auto">
                 {/*Header*/}
                <header className="text-center mb-16">
                    <h1 className="text-5xl font-bold tracking-widest text-cyan-400">
                        SMELL LAB SIMULATOR
                    </h1>
                    <p className="text-cyan-200/50 mt-2">Futuristic Odor Analysis Interface</p>
                </header>

                 {/*Scan Random Sample */}
                <section className="flex justify-center">
                    <button className="group relative px-12 py-6 bg-cyan-400/50 text-black font-semibold text-xl rounded-xl shadow-lg shadow-cyan-400/30 hover:bg-cyan-300/50 transition">
                        SCAN RANDOM SAMPLE
                        <ArrowRight className="inline-block ml-3 group-hover:translate-x-1 transition" />
                    </button>
                </section>

                {/* Dashboard Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    {/* Top Specimens */}
                    <CardHomePage title="Top Specimens" list={["#01 Burnt Plastic", "#02 Old Socks", "#03 Vanilla Mist"]}/>

                    {/* Recent Entries */}
                    <CardHomePage title="Recent Entries" list={["Wet Dog (2h ago)", "Gasoline Fumes (5h ago)", "Pine Forest (1d ago)"]}/>

                    {/* Search Bar */}
                    <CardInput label={"Search Specimen Database"} value={""} placeholder={'Search..'}/>

                    <div className="bg-white/20 rounded-2xl p-6 border border-cyan-400/30 shadow-cyan-400/30 shadow-lg flex flex-col justify-between">
                        <h2 className="text-cyan-300/70 font-semibold text-lg mb-4">Search Specimen Database</h2>
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full px-4 py-2 rounded-lg bg-white/10 text-white/70 border border-cyan-400/30 focus:border-cyan-300 outline-none"
                        />
                    </div>
                </section>

                 {/*Specimen Grid */}
                <section>
                    <h2 className="text-2xl font-semibold text-cyan-300/70 mb-6">Specimen Grid</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {["Burnt Plastic", "Old Basement", "Ocean Breeze", "Wet Dog", "Gasoline", "Fresh Grass"].map(
                            (item, i) => (
                                <CardSpecimen key={i} title={item} rarity={Math.floor(Math.random()*5)} toxicity={Math.floor(Math.random()*100)}/>
                            )
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}