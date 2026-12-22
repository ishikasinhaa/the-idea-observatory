/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#050608',
        graphite: '#0B1117',
        graphiteLight: '#101922',
        petrol: {
          DEFAULT: '#132B3B',
          deep: '#0B1A24',
          soft: 'rgba(19, 43, 59, 0.45)',
        },
        steel: '#7C92A1',
        chrome: {
          DEFAULT: '#7BC8EB',
          ice: '#B8EBFA',
          deep: '#24526E',
          silver: '#EAF6FC',
        },
        ice: '#EAF6FC',
        line: 'rgba(184, 235, 250, 0.12)',
        lineStrong: 'rgba(184, 235, 250, 0.24)',
        // Backwards-compatible aliases mapped strictly to Liquid Chrome Blue
        auroraBg: '#050608',
        surface: '#0B1117',
        lavender: '#132B3B',
        violet: {
          DEFAULT: '#7BC8EB',
          hover: '#B8EBFA',
          soft: 'rgba(123, 200, 235, 0.12)',
          glow: 'rgba(123, 200, 235, 0.22)',
        },
        indigo: {
          DEFAULT: '#EAF6FC',
          dark: '#050608',
        },
        textPrimary: '#EAF6FC',
        textSecondary: '#7C92A1',
        borderSubtle: 'rgba(184, 235, 250, 0.13)',
        accentBlue: '#132B3B',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        condensed: ['"Barlow Condensed"', '"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'studio': '0 28px 72px -20px rgba(0, 0, 0, 0.85)',
        'pass': '0 32px 68px -20px rgba(0, 0, 0, 0.88), 0 0 0 1px rgba(184, 235, 250, 0.16)',
        'chrome': '0 0 32px rgba(123, 200, 235, 0.18)',
      },
    },
  },
  plugins: [],
};
