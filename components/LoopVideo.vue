<!-- Kurzes Video ohne Ton in Dauerschleife. Es lädt erst, wenn es fast im Bild ist, bis dahin
     steht das Standbild da. Außerhalb des Bilds hält es an. Antippen oder Leertaste/Enter pausiert
     (WCAG 2.2.2).
     src: Pfad zur mp4 (Pflicht), das Standbild liegt als .jpg daneben. beschreibung: was zu sehen ist (Pflicht).
     Neues Video verkleinern (ohne Ton, 480 px breit) und Standbild erzeugen:
       ffmpeg -i original.mp4 -an -vf scale=480:-2 -c:v libx264 -preset veryslow -crf 29 -pix_fmt yuv420p -movflags +faststart video.mp4
       ffmpeg -i video.mp4 -frames:v 1 -q:v 6 video.jpg -->
<script setup>
const props = defineProps({
  src: { type: String, required: true },
  beschreibung: { type: String, required: true },
});

const video = ref(null);
const standbild = computed(() => props.src.replace(/\.mp4$/, ".jpg"));
// von Hand angehalten: beim Zurückscrollen nicht wieder starten
let angehalten = false;
let beobachter;

// play() lehnt der Browser z. B. im Stromsparmodus ab, dann bleibt das Standbild
const abspielen = () => video.value?.play().catch(() => {});

function umschalten() {
  angehalten = !video.value.paused;
  if (angehalten) video.value.pause();
  else abspielen();
}

onMounted(() => {
  // Vue setzt muted nicht als Attribut, ohne Stummschaltung startet das Video nicht von selbst
  video.value.muted = true;
  beobachter = new IntersectionObserver(
    (eintraege) => {
      // bei schnellem Scrollen kommen mehrere auf einmal, der letzte gilt
      const eintrag = eintraege.at(-1);
      if (!eintrag.isIntersecting) video.value?.pause();
      else if (!angehalten) abspielen();
    },
    { rootMargin: "200px 0px" },
  );
  beobachter.observe(video.value);
});
onBeforeUnmount(() => beobachter?.disconnect());
</script>

<template>
  <video
    ref="video"
    :src="src"
    :poster="standbild"
    :aria-label="beschreibung"
    muted
    loop
    playsinline
    preload="none"
    role="button"
    tabindex="0"
    title="Klicken zum Pausieren oder Abspielen"
    @click="umschalten"
    @keydown.enter.space.prevent="umschalten"
  ></video>
</template>

<style scoped>
video {
  cursor: pointer;
}
</style>
