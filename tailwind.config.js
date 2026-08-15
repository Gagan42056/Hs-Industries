/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          950: '#070A0F', // Pitch technical dark
          900: '#0B0F17', // Very dark navy / charcoal
          850: '#0F172A', // Slate dark backdrop
          800: '#1E293B', // Steel border / card dark
          700: '#334155', // Dark steel gray
          600: '#475569', // Muted steel
          500: '#64748B', // Body text muted slate
          400: '#94A3B8', // Technical label text
          300: '#CBD5E1', // Border subtle light
          200: '#E2E8F0', // Border standard light
          100: '#F1F5F9', // Off-white section fill
          50:  '#F8FAFC', // Light crisp background
        },
        brand: {
          blue: '#2563EB',      // Primary Industrial Blue accent
          'blue-hover': '#1D4ED8',
          'blue-light': '#EFF6FF',
          'blue-glow': 'rgba(37, 99, 235, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        widest: '0.25em',
        mega: '0.35em',
      }
    },
  },
  plugins: [],
}
