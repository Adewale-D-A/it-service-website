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
        "custom-7thcare-gradient":
          "linear-gradient(360deg, #E6E6EF 0%, #EDEDEE 42%, #D4CCCC 100%)",
        "custom-99keys-gradient":
          "linear-gradient(359.61deg, #E6E6EF -16.27%, #E9EBF8 54.16%, rgba(0, 124, 215, 0.24) 96.88%)",
        "custom-fireside-gradient":
          "linear-gradient(359.61deg, #E6E6EF -16.27%, #E9EBF8 54.16%, #D6CFCF 96.88%)",
        "custom-premium-gradient":
          "linear-gradient(360deg, #E6E6EF 0%, #EDEDEE 42%, #D4CCCC 100%)",
        "custom-trybz-gradient":
          "linear-gradient(359.51deg, rgba(230, 239, 233, 0.54) -31.2%, #E9EBF8 23.6%, rgba(215, 93, 0, 0.24) 96.82%)",
        "custom-fiat-gradient":
          "linear-gradient(360deg, #E6E6EF 0%, #EDEDEE 42%, #D4CCCC 100%)",
        "custom-morgen-gradient":
          "linear-gradient(359.61deg, #E6E6EF -16.27%, #E9EBF8 54.16%, rgba(101, 176, 232, 0.54) 96.88%)",
        "custom-anoncare-gradient":
          "linear-gradient(359.61deg, #cad1d7 -16.27%, #bfd7b9 54.16%, rgba(101, 176, 232, 0.54) 96.88%)",
      },
      colors: {
        primary: {
          500: "#33347E",
          600: "#1e1f60",
        },
        grey_one: {
          500: "#8A8A8F",
          600: "#54545C",
        },
      },
    },
  },
  plugins: [],
};
export default config;
