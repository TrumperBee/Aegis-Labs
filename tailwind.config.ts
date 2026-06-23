import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0D12",
        surface: "#11151C",
        accent: "#B8862B",
        "accent-muted": "#8C6A23",
        steel: "#5A6B73",
        "text-primary": "#EDEFF2",
        "text-secondary": "#8B93A1",
        "border-hairline": "#1E232B",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
}
export default config
