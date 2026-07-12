import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      maxWidth: {
        shell: "1700px",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      colors: {
        ink: "#080b10",
        graphite: "#10161d",
        panel: "rgba(15, 22, 29, 0.78)",
        line: "rgba(177, 211, 232, 0.16)",
        mist: "#dbe7ee",
        muted: "#8395a4",
        cyan: "#7ed7e8",
        steel: "#8ba6b6",
        amber: "#d8b982",
      },
      boxShadow: {
        glow: "0 0 44px rgba(126, 215, 232, 0.18)",
        lift: "0 24px 80px rgba(0, 0, 0, 0.42)",
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 20% 15%, rgba(126, 215, 232, 0.16), transparent 34%), radial-gradient(circle at 78% 22%, rgba(216, 185, 130, 0.12), transparent 28%), linear-gradient(135deg, #070a0f 0%, #0f151d 55%, #07090d 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
