import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import {CardHomePage} from "@/components/ui/CardHomePage";
import {CardSpecimen} from "@/components/ui/CardSpecimen";
import {CardInput} from "@/components/ui/CardInput";
import axios from "axios";
import {GetRandom} from "@/types/smells";
import {CardInputAdd} from "@/components/ui/CardInputAdd";

export default async function Home() {
    const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

    const resPopular = await axios.get(`${API_URL}/popular`);
    const popular = resPopular.data;

    let random: GetRandom[] = [];
    const requests = Array.from({ length: 9 }, () =>
        axios.get(`${API_URL}/random`)
    );
    const results = await Promise.all(requests);
    random = results.map((res) => res.data);

    const addSample = async (value:string) => {
        const res = await axios.post(API_URL, {smellType: value});
        console.log(res.data);
    }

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
                    <button className="group relative px-12 py-6 bg-cyan-400 text-black font-semibold text-xl rounded-xl shadow-lg shadow-cyan-400/30 hover:bg-cyan-300 transition">
                        SCAN RANDOM SAMPLE
                        <ArrowRight className="inline-block ml-3 group-hover:translate-x-1 transition" />
                    </button>
                </section>

                {/* Dashboard Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    {/* Top Specimens */}
                    <CardHomePage title="Top Specimens" list={popular} showIndex={true}/>

                    {/* Recent Entries */}
                    {/*<CardHomePage title="Recent Entries" list={random.slice(0, 3)}/>*/}

                    <CardInputAdd
                        label="Add New Specimen"
                        placeholder="Enter smell type..."
                    />

                    {/* Search Bar */}
                    <CardInput label={"Search Specimen Database"} value={""} placeholder={'Search..'}/>

                </section>

                 {/*Specimen Grid */}
                <section>
                    <h2 className="text-2xl font-semibold text-cyan-300/70 mb-6">Specimen Grid</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {random.slice(3, 9).map(
                            (item, i) => (
                                <CardSpecimen key={i} title={item.smellType} rarity={Math.floor(Math.random()*5)} toxicity={Math.floor(Math.random()*100)}/>
                            )
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}