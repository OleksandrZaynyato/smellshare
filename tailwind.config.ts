/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx}', // for Next 13+ app dir
        './pages/**/*.{js,ts,jsx,tsx}', // for pages dir
        './components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {},
    },
    plugins: [],
    safelist: [
        'gap-4', 'gap-6',
        'hover:bg-cyan-600',
        'placeholder-cyan-700',
        'bg-cyan-400', 'bg-cyan-500'
    ]
};
