/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                heading: ['var(--font-heading)'],
                body: ['var(--font-body)'],
            },
            colors: {
                'primary-blue': '#38BDF8',
                'primary-blue-dark': '#0EA5E9',
                'accent-gold': '#FFC107',
                'accent-gold-dark': '#F59E0B',
            },
        },
    },
    plugins: [],
}
