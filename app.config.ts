// Was Eskalation Essen anders macht als die Vorgaben im Competitions-Layer
// (layers/dev-competitions/app.config.ts bzw. github:steffkes/competitions-layer).
export default defineAppConfig({
  competition: {
    // Mobil: etwas oberhalb der Mitte, damit Helm und Handläufe im Bild bleiben (Hero dort nur 40 % hoch)
    hero: {
      position: { mobil: "50% 35%", desktop: "50% 50%" },
    },

    navigation: [{ to: "/", label: "Startseite" }],

    og: {
      imageAlt:
        "Feuerwehrmann läuft die orange Rolltreppe am Ruhr Museum auf Zollverein hoch",
    },
  },
});
