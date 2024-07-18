import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "custom-gradient":
          "linear-gradient(111.34deg, rgba(102, 102, 140, 0.4928) -13.62%, rgba(169, 169, 199, 0.138688) 19.95%, rgba(143, 143, 176, 0.3136) 52.62%, rgba(176, 176, 205, 0.0896) 95.43%)",
      },

      colors: {
        primary: {
          500: "#33347E",
          600: "#1e1f60",
        },
      },
    },
  },
  plugins: [],
};
export default config;
