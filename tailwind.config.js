/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    dark: '#000000',
                    primary: '#00a5e5',
                    accent: '#125d9b',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'], // Professional sans-serif
            }
        },
    },
    plugins: [],
}
