/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        /* Background classes (e.g., bg-primary, bg-card) */
        'primary': 'var(--bg-primary)',
        'secondary': 'var(--bg-secondary)',
        'card': 'var(--bg-card)',
        'hover': 'var(--bg-hover)',
        'input': 'var(--bg-input)',
        'badge': 'var(--bg-badge)',

        /* Border classes (e.g., border-color, border-light) */
        'color': 'var(--border-color)',
        'light': 'var(--border-light)',

        /* Text classes (e.g., text-primary, text-secondary) - Tailwind allows 
           nesting for textColors, but using text-primary works if mapped properly.
           Wait, if we defined 'primary': 'var(--bg-primary)', mapped to bg-primary, 
           then 'text-primary' would ALSO be '--bg-primary'. 
           We must separate them correctly using textColor and backgroundColor plugins! */
      },
      backgroundColor: {
        'primary': 'var(--bg-primary)',
        'secondary': 'var(--bg-secondary)',
        'card': 'var(--bg-card)',
        'hover': 'var(--bg-hover)',
        'input': 'var(--bg-input)',
        'badge': 'var(--bg-badge)',
        'accent': 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-light': 'var(--accent-light)',
        'green': 'var(--green)',
        'green-light': 'var(--green-light)',
        'green-bg': 'var(--green-bg)',
        'red': 'var(--red)',
        'red-light': 'var(--red-light)',
        'red-bg': 'var(--red-bg)',
        'yellow': 'var(--yellow)',
        'yellow-light': 'var(--yellow-light)',
      },
      textColor: {
        'primary': 'var(--text-primary)',
        'secondary': 'var(--text-secondary)',
        'tertiary': 'var(--text-tertiary)',
        'inverse': 'var(--text-inverse)',
        'accent': 'var(--accent)',
        'green': 'var(--green)',
        'red': 'var(--red)',
        'yellow': 'var(--yellow)',
      },
      borderColor: {
        'color': 'var(--border-color)',
        'light': 'var(--border-light)',
        'accent': 'var(--accent)',
        'color/40': 'color-mix(in srgb, var(--border-color) 40%, transparent)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
      transitionProperty: {
        DEFAULT: 'background-color, border-color, color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease',
      },
    },
  },
  plugins: [],
}
