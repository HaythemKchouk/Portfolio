export default {
  content: [
    "./index.html",             // Scan ton index.html pour les classes Tailwind
    "./src/**/*.{js,ts,jsx,tsx}" // Scan tous les fichiers JS/TS/JSX/TSX dans src
  ],
  theme: {
    extend: {}, // Ajouter tes personnalisations ici si besoin
  },
  plugins: [],  // Ajouter des plugins Tailwind ici si besoin
}
