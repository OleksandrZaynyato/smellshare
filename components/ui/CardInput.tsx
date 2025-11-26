"use client";

import Swal from 'sweetalert2';
import React from 'react';

type props = {
    label: string;
    placeholder?: string;
    value: string;
}

export const CardInput: React.FC<props> = ({label, placeholder, value}) => {
    return (
        <div className="bg-white opacity-90 rounded-2xl p-6 border border-cyan-400/30 shadow-cyan-400/30 shadow-lg flex flex-col justify-between">
            <h2 className="text-cyan-700 font-semibold text-lg mb-4">Search Specimen Database</h2>
            <input
                type="text"
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-cyan-700 border border-cyan-400 opacity-40 focus:border-cyan-500 outline-none"
                placeholder={placeholder}
                value={value}
                readOnly
                onFocus={() =>
                    Swal.fire({
                        title: 'Error!',
                        text: 'Not available in demo version',
                        icon: 'error',
                        confirmButtonText: 'Cool',
                        position: 'top-end',
                        toast: true,
                        timer: 3000,
                        timerProgressBar: true,
                        showConfirmButton: false,
                    })
                }
            />
        </div>
    );
}