/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0d0d0d',       // primary background
        surface: '#161616',   // slightly raised panel
        panel: '#1c1c1c',     // card / testimonial rail bg
        line: 'rgba(248,248,248,0.12)', // hairline dividers
        muted: 'rgba(248,248,248,0.45)', // secondary text
        faint: 'rgba(248,248,248,0.18)', // ghost / watermark text
        paper: '#f8f8f8'      // primary text / white surfaces
      },
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'],
        body: ['"Archivo"', 'sans-serif']
      },
      fontSize: {
        'hero': ['clamp(2.4rem, 5.6vw, 5.2rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'display': ['clamp(2.2rem, 5vw, 4.6rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'mega': ['clamp(3.5rem, 9.5vw, 9rem)', { lineHeight: '0.92', letterSpacing: '-0.03em' }]
      },
      letterSpacing: {
        widest2: '0.28em'
      },
      transitionTimingFunction: {
        reveal: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }
    }
  },
  plugins: []
}
