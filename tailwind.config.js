/** @type {import('tailwindcss').Config} */
export default {
  content: [],
  theme: {
    extend: {
      fontSize: {
        'display-lg': ['57px', '64px'],
        'logo': ['40px', '32px'],
      },
      spacing:{
        '18': '4.5rem',
        '42': '10.5rem'
      },
      letterSpacing: {
        'h3': '-0.006em',
      },
  },

  fontFamily: {
    default: ['Inter', 'sans-serif'],
    public: ['"Public Sans"', 'sans-serif'],
  },
  colors: {
    primary: '#FCFDFF',
    secondary:'#EEF1FF',
    blue:'#463ADD',
    degradeStart:'#463ADD',
    degradeVia:'#692FE3',
    degradeEnd:'#FF00FB',
    black:'#000000',
    white:'#FFFFFF',
    autreNoir:'#1E1F24',
    grey:'#81828C',
    transparent:'transparent',
    grisPasGris:'#F0F0F3',
    grisBordure:'#E7E8EC',
    grisBadge:'#CDCED6',
    fondBadge:'#F9F9FB'
  },
  },

  plugins: [],
}
