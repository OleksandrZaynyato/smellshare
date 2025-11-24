'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <main className="relative min-h-screen bg-black text-white p-8 overflow-hidden">
            {/* Background Image */}
            <Image
                src="/LabXchange.png"
                alt="Lab Background"
                fill
                className="object-cover opacity-10"
            />

            {/* Page Content */}
            <div className="relative space-y-12">
                {/* Header */}
                <header className="text-center mb-16">
                    <h1 className="text-5xl font-bold tracking-widest text-cyan-400/50">
                        SMELL LAB SIMULATOR
                    </h1>
                    <p className="text-cyan-200/50 mt-2">Futuristic Odor Analysis Interface</p>
                </header>

                {/* Scan Random Sample */}
                <section className="flex justify-center">
                    <button className="group relative px-12 py-6 bg-cyan-400/50 text-black font-semibold text-xl rounded-xl shadow-lg shadow-cyan-400/30 hover:bg-cyan-300/50 transition">
                        SCAN RANDOM SAMPLE
                        <ArrowRight className="inline-block ml-3 group-hover:translate-x-1 transition" />
                    </button>
                </section>

                {/* Dashboard Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    {/* Top Specimens */}
                    <div className="bg-white/20 rounded-2xl p-6 border border-cyan-400/30 shadow-cyan-400/30 shadow-lg">
                        <h2 className="text-cyan-300/70 font-semibold text-lg mb-4">Top Specimens</h2>
                        <ul className="space-y-2 text-gray-100/60 text-sm">
                            <li>#01 Burnt Plastic</li>
                            <li>#02 Old Socks</li>
                            <li>#03 Vanilla Mist</li>
                        </ul>
                    </div>

                    {/* Recent Entries */}
                    <div className="bg-white/20 rounded-2xl p-6 border border-cyan-400/30 shadow-cyan-400/30 shadow-lg">
                        <h2 className="text-cyan-300/70 font-semibold text-lg mb-4">Recent Entries</h2>
                        <ul className="space-y-2 text-gray-100/60 text-sm">
                            <li>Wet Dog (2h ago)</li>
                            <li>Gasoline Fumes (5h ago)</li>
                            <li>Pine Forest (1d ago)</li>
                        </ul>
                    </div>

                    {/* Search Bar */}
                    <div className="bg-white/20 rounded-2xl p-6 border border-cyan-400/30 shadow-cyan-400/30 shadow-lg flex flex-col justify-between">
                        <h2 className="text-cyan-300/70 font-semibold text-lg mb-4">Search Specimen Database</h2>
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full px-4 py-2 rounded-lg bg-white/10 text-white/70 border border-cyan-400/30 focus:border-cyan-300 outline-none"
                        />
                    </div>
                </section>

                {/* Specimen Grid */}
                <section>
                    <h2 className="text-2xl font-semibold text-cyan-300/70 mb-6">Specimen Grid</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {["Burnt Plastic", "Old Basement", "Ocean Breeze", "Wet Dog", "Gasoline", "Fresh Grass"].map(
                            (item, i) => (
                                <div
                                    key={i}
                                    className="bg-white/20 border border-cyan-400/30 shadow-cyan-400/20 shadow-md p-5 rounded-xl hover:border-cyan-300/50 transition"
                                >
                                    <h3 className="text-lg font-semibold text-cyan-200/70">{item}</h3>
                                    <p className="text-sm text-gray-100/60 mt-2">Toxicity: </p>
                                    <p className="text-sm text-gray-100/60">Rarity: ★★★★☆</p>
                                </div>
                            )
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}