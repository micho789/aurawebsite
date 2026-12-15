// import flowbite from "flowbite-react/tailwind";

// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,jsx}", flowbite.content()],
//   theme: {
//     extend: {
//       colors: {
//         ink: "#171717",
//         gold: { DEFAULT: "#C5A46D", dark: "#A8864F" },
//         cream: "#FAF8F5",
//         body: "#292929",
//         muted: "#858585",
//       },
//       fontFamily: {
//         display: ['"Cormorant Garamond"', "Georgia", "serif"],
//         sans: ["Jost", "system-ui", "sans-serif"],
//       },
//     },
//   },
//   plugins: [flowbite.plugin()],
// };

import flowbite from "flowbite-react/tailwind";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}", flowbite.content()],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        gold: { DEFAULT: "#C5A46D", dark: "#A8864F" },
        cream: "#FAF8F5",
        body: "#292929",
        muted: "#858585",
        // new: colors taken from the design
        peach: "#FDEBD8",
        lavender: { DEFAULT: "#E9E3FA", light: "#F3EEFB" },
        mist: "#F5F5F5", // light grey card background
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Jost", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [flowbite.plugin()],
};
