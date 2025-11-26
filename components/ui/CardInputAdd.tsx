"use client";
import {useState} from "react";
import axios from "axios";
import Swal from "sweetalert2";

type Props = {
    label: string;
    placeholder?: string;
};

export const CardInputAdd: React.FC<Props> = ({label, placeholder}) => {
    const [value, setValue] = useState("");

    const handleSubmit = async () => {
        if (!value.trim()) {
            Swal.fire({
                title: "Error!",
                text: "Input cannot be empty",
                icon: "error",
                toast: true,
                position: "top-end",
                timer: 2000,
                showConfirmButton: false,
            });
            return;
        }

        try {
            const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/`, {
                smellType: value,
            });
            console.log("Created:", res.data);
            setValue("");
            Swal.fire({
                title: "Success!",
                text: `Added: ${res.data.smellType}`,
                icon: "success",
                toast: true,
                position: "top-end",
                timer: 2000,
                showConfirmButton: false,
            });
        } catch (err) {
            console.error(err);
            Swal.fire({
                title: "Error!",
                text: "Something went wrong",
                icon: "error",
                toast: true,
                position: "top-end",
                timer: 2000,
                showConfirmButton: false,
            });
        }
    };

    return (
        <div className="bg-white opacity-90 rounded-2xl p-6 border border-cyan-400 shadow-lg shadow-cyan-400/30 flex flex-col gap-4">
            <h2 className="text-cyan-700 font-semibold text-lg">{label}</h2>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white text-cyan-700 border border-cyan-400 placeholder-cyan-600 placeholder-opacity-50 focus:border-cyan-500 outline-none"
            />
            <button
                onClick={handleSubmit}
                className="bg-cyan-400 hover:bg-cyan-300 text-black font-semibold px-4 py-2 rounded-xl shadow-lg transition duration-200"
            >
                Submit
            </button>
        </div>
    );
};
