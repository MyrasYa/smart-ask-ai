/** @type {import('tailwindcss').Config} */
export default {
  content: ["./public/**/*.html"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Stack Sans Notch"', '"Space Grotesk"', "sans-serif"],
        body: ['"Allo"', "sans-serif"],
      },
    },
  },
};
