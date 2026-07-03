/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        'primary-light': '#1e293b',
        secondary: '#334155',
        accent: '#3b82f6',
        'accent-light': '#60a5fa',
        border: '#e2e8f0',
        'text-muted': '#64748b',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        light: {
          primary: '#0f172a',
          secondary: '#334155',
          accent: '#3b82f6',
          neutral: '#64748b',
          'base-100': '#ffffff',
          'base-200': '#f1f5f9',
          'base-300': '#e2e8f0',
        },
        dark: {
          primary: '#1e293b',
          secondary: '#64748b',
          accent: '#60a5fa',
          neutral: '#94a3b8',
          'base-100': '#0f172a',
          'base-200': '#1e293b',
          'base-300': '#334155',
        },
      },
    ],
  },
}
