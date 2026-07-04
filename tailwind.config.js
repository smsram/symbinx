/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "void-black": "#050505",
        carbon: "#0F1117",
        graphite: "#1A1D27",
        slate: "#2A2D37",
        "silver-mist": "#8B9099",
        "polar-white": "#F0F2F5",
        "symbinx-mint": "#5BD4A4",
        "neon-jade": "#3EFFA8",
        "deep-teal": "#1B4D3E",
        "emerald-dusk": "#0D2B22",
        "coral-flame": "#FF6B6B",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
        logo: ["var(--font-montserrat)", "sans-serif"],
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 15px rgba(62, 255, 168, 0.3)" },
          "50%": { boxShadow: "0 0 30px rgba(62, 255, 168, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};
