/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0e0e0e', 2: '#161514', 3: '#22201d' },
        bone: { DEFAULT: '#f5f1ea', 2: '#ebe5da' },
        stone: { DEFAULT: '#8a847a', dark: '#5e5a53' },
        gold: { DEFAULT: '#c8a96a', deep: '#9c7f45' },
        whatsapp: '#25D366',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      spacing: {
        nav: '5rem', // navbar height
        section: '6rem', // vertical section padding (mobile)
        'section-lg': '8rem', // vertical section padding (desktop)
      },
      letterSpacing: {
        eyebrow: '0.32em',
        button: '0.2em',
      },
      borderRadius: {
        sharp: '2px',
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      keyframes: {
        kenburns: {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.12)' },
        },
        rise: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-from-right': {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-from-left': {
          from: { opacity: '0', transform: 'translateX(-24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        pop: {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.96)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'line-up': {
          from: { transform: 'translateY(110%)' },
          to: { transform: 'translateY(0)' },
        },
        'nav-in': {
          from: { opacity: '0', transform: 'translateY(-100%)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'grow-x': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        'scroll-cue': {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
      },
      animation: {
        kenburns: 'kenburns 24s linear infinite alternate',
        rise: 'rise 0.5s cubic-bezier(0.23, 1, 0.32, 1) both',
        'fade-up': 'fade-up 0.3s cubic-bezier(0.23, 1, 0.32, 1) both',
        'slide-from-right': 'slide-from-right 0.3s cubic-bezier(0.23, 1, 0.32, 1) both',
        'slide-from-left': 'slide-from-left 0.3s cubic-bezier(0.23, 1, 0.32, 1) both',
        pop: 'pop 0.3s cubic-bezier(0.23, 1, 0.32, 1) 0.6s both',
        'line-up': 'line-up 1.1s cubic-bezier(0.23, 1, 0.32, 1) both',
        'nav-in': 'nav-in 0.9s cubic-bezier(0.23, 1, 0.32, 1) 0.1s backwards',
        'grow-x': 'grow-x 1.2s cubic-bezier(0.23, 1, 0.32, 1) both',
        'scroll-cue': 'scroll-cue 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite',
      },
    },
  },
  plugins: [],
}
