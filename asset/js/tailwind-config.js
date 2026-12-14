/* Konfigurasi Tailwind Play CDN — dimuat setelah script CDN */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream: '#F6F8FC',
        sand: '#E7EEF8',
        forest: '#14285C',
        moss: '#204598',
        clay: '#CE1126',
        gold: '#9DC4FF',
        ink: '#0B1730'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif']
      },
      boxShadow: {
        soft: '0 24px 70px -32px rgba(20, 40, 92, 0.45)'
      }
    }
  }
};
