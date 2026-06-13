/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        background: {
          light: "#F8FAFC",
          dark: "#09090B",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#18181B",
        },
        secondary: {
          light: "#F1F5F9",
          dark: "#27272A",
        },
        hydration: "#06B6D4",
        sleep: "#8B5CF6",
        habits: "#10B981",
        nutrition: "#F59E0B",
        companion: "#6366F1",
      },
      borderRadius: {
        'sm': '12px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      spacing: {
        '4': '4px',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '20': '20px',
        '24': '24px',
        '32': '32px',
        '40': '40px',
        '48': '48px',
        '64': '64px',
      }
    },
  },
  plugins: [],
};
