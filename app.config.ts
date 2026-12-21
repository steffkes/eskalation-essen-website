// Was Eskalation Essen anders macht als die Vorgaben im Competitions-Layer
// (layers/dev-competitions/app.config.ts bzw. github:steffkes/competitions-layer).
export default defineAppConfig({
  competition: {
    navigation: [{ to: "/", label: "Startseite" }],

    og: {
      imageAlt:
        "Feuerwehrmann läuft die orange Rolltreppe am Ruhr Museum auf Zollverein hoch",
    },
  },
});
