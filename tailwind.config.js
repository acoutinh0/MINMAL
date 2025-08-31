/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.html", "./public/**/*.{js,ts}"],
  theme: {
    extend: {
      colors: {
        brand: "#6B3FF2",
        accent: "#E23C31",
        bg: "var(--bg)",
        fg: "var(--fg)",
      },
      borderRadius: {
        'md': '12px',
        'lg': '16px',
      }
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        minmal: {
          "primary": "#6B3FF2",
          "secondary": "#E23C31",
          "base-100": "#0B0A12",
          "base-200": "#11101A",
          "neutral": "#1c1b25",
          "info": "#0ea5e9",
          "success": "#16a34a",
          "warning": "#d97706",
          "error": "#ef4444",
        }
      },
      "light"
    ]
  }
};
