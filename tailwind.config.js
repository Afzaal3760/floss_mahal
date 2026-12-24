/** @type {import('tailwindcss').Config} */
export default { content:['./index.html','./src/**/*.{ts,tsx}'], theme:{ extend:{
 colors:{ magenta:{DEFAULT:'#D81B60',deep:'#B90946',dark:'#84103B'}, plum:'#2B0A1A', blush:'#FFF5FA', petal:'#FDE7F3' },
 fontFamily:{ display:['"Playfair Display"','serif'], sans:['"DM Sans"','sans-serif'] },
 boxShadow:{ soft:'0 18px 40px -18px rgba(167,15,81,.28)', card:'0 14px 34px -14px rgba(167,15,81,.25)' }
}}, plugins:[] }
