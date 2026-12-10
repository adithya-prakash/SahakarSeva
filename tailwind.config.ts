import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Nod-inspired editorial cooperative palette:
        // Deep Forest (#063722), Jade (#0B5E38), Electric Citron (#D8F54A), Coral (#EE5630)
        "forest-950": "#042818",
        "forest-900": "#063722",
        "forest-800": "#083D26",
        "forest-700": "#0D3B27",
        "citron-500": "#CBEB32",
        "citron-400": "#D8F54A",
        "citron-300": "#E5FA7A",
        "citron-100": "#F4FCD0",
        "coral-600": "#D64522",
        "coral-500": "#EE5630",
        "coral-100": "#FDE7E1",

        // Existing semantic scale mapped to the new editorial palette
        "green-900": "#063722",
        "green-800": "#083D26",
        "green-700": "#0B5E38",
        "green-600": "#0E6B40",
        "green-500": "#15804E",
        "green-100": "#DFF2E8",
        "green-50": "#F1F9F4",
        "orange-600": "#D64522",
        "orange-500": "#EE5630",
        "orange-400": "#F27454",
        "orange-100": "#FDE7E1",
        "sand": "#F4F5F4",
        "ink-900": "#0D1511",
        "ink-700": "#323D37",
        "ink-600": "#46524C",
        "ink-500": "#5A655F",
        "ink-300": "#A3ADA8",
        "ink-200": "#D2D8D4",
        "ink-100": "#E5E8E6",
        "ink-50": "#F4F5F4",
        "danger-500": "#EE5630",
        "warn-500": "#C08A1A"
      },
      fontFamily: {
        sans: [
          '"Host Grotesk"',
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif"
        ]
      },
      boxShadow: {
        card: "0 1px 2px rgba(6, 55, 34, 0.04), 0 8px 24px rgba(6, 55, 34, 0.05)",
        elevated: "0 12px 32px -4px rgba(6, 55, 34, 0.12), 0 2px 6px rgba(6, 55, 34, 0.04)",
        citron: "0 14px 30px -6px rgba(216, 245, 74, 0.45)",
        phone: "0 30px 60px -10px rgba(6, 55, 34, 0.35), 0 0 0 12px #0a1110"
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem"
      }
    }
  },
  plugins: []
};

export default config;
