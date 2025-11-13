/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Custom grayscale palette
                "light-white": "#FAFAFB",
                "light-white-100": "#F3F3F4",
                "light-white-400": "#E5E7EB",
                "nav-border": "#E4E4E7",
                "gray-50": "#FAFAFA",
                "gray-100": "#F5F5F5",
                "gray-200": "#E5E7EB",
                "gray-300": "#D1D5DB",
            },
            boxShadow: {
                menu: "0px 5px 15px rgba(0, 0, 0, 0.1)",
                card: "0 2px 8px rgba(0, 0, 0, 0.05)",
            },
            fontFamily: {
                inter: ["Inter", "sans-serif"],
            },
            borderRadius: {
                xl: "1rem",
                "2xl": "1.5rem",
            },
            container: {
                center: true,
                padding: {
                    DEFAULT: "1rem",
                    md: "2rem",
                    lg: "4rem",
                },
            },
        },
    },
    plugins: [],
};



