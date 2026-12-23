<script setup>
const { event } = await useEvent();

const fakten = [
  { heading: "Länge", title: "58 m" },
  { heading: "Höhe", title: "24 m" },
  { heading: "Fahrzeit", title: "90 s" },
];

// looping videos need a way to stop them (WCAG 2.2.2)
const togglePlay = (e) =>
  e.target.paused ? e.target.play() : e.target.pause();
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <div class="content">
        <p class="is-size-4 has-text-weight-bold mb-3">
          Rauf, während sie runterfährt.
        </p>

        <p class="is-size-5">
          Der Treppenlauf für Feuerwehrleute gegen die Rolltreppe – 2027 auf der
          längsten freistehenden Rolltreppe Deutschlands, am Ruhr Museum im
          UNESCO-Welterbe Zollverein in Essen.
        </p>

        <p>
          Hochhäuser, Skiflugschanzen, Aussichtstürme – alles schon gelaufen.
          Aber eine Treppe, die dir entgegenkommt? Das gab's in Deutschland noch
          nie.
        </p>
      </div>

      <FaktenLeiste :fakten="fakten" class="mb-5" />

      <p class="mb-6">
        <a href="#mitmachen" class="button is-primary is-medium is-fullwidth has-text-weight-bold">
          Ich will mitlaufen!
        </a>
      </p>

      <h2 class="title is-4">So fühlt sich das an</h2>

      <div class="fixed-grid has-2-cols mb-5">
        <div class="grid">
          <figure class="cell">
            <div class="image is-9by16">
              <video
                class="has-ratio has-radius-normal"
                src="/videos/laeufer-nach-oben.mp4"
                autoplay
                muted
                loop
                playsinline
                preload="auto"
                title="Klicken zum Pausieren"
                @click="togglePlay"
              ></video>
            </div>
            <figcaption class="has-text-grey-dark is-size-7 mt-1">
              58 Meter. Kein Absatz. Keine Pause.
            </figcaption>
          </figure>
          <figure class="cell">
            <div class="image is-9by16">
              <video
                class="has-ratio has-radius-normal"
                src="/videos/zollverein-testlauf.mp4"
                autoplay
                muted
                loop
                playsinline
                preload="auto"
                title="Klicken zum Pausieren"
                @click="togglePlay"
              ></video>
            </div>
            <figcaption class="has-text-grey-dark is-size-7 mt-1">
              Die Treppe hört nicht auf. Du schon?
            </figcaption>
          </figure>
        </div>
      </div>

      <QuoteElement name="Marcus" department="FF Taufkirchen/Vils">
        Ja bist du deppert 🙈
      </QuoteElement>

      <h2 class="title is-4 mt-6">Zwei Runden gegen die Maschine</h2>

      <div class="content">
        <ol>
          <li>
            <strong>Qualifying:</strong> Die Rolltreppe steht still – du läufst
            sie hoch wie eine normale Treppe. Bleib unter der Cut-off-Zeit und
            du bist im Finale.
          </li>
          <li>
            <strong>Finale:</strong> Jetzt fährt sie nach unten – und du läufst
            trotzdem rauf. Auch hier zählt die Cut-off-Zeit: Wer sie reißt, ist
            raus.
          </li>
        </ol>

        <p>Cut-off-Zeiten und Wertung geben wir rechtzeitig bekannt.</p>
      </div>

      <figure class="image is-4by3 mb-5">
        <Foto
          src="/images/testlauf/team-rolltreppe.jpg"
          :breite="1600"
          sizes="(max-width: 1023px) calc(100vw - 3rem), 50vw"
          alt="Zwei Feuerwehrleute posieren lachend auf der Rolltreppe"
          class="has-radius-normal"
          loading="lazy"
        />
      </figure>

      <QuoteElement name="Martin" department="BF Krefeld">
        Die Lichter anmachen, bevor die Lampen ausgehen 🤣
      </QuoteElement>
    </div>
  </section>

  <ImageSection
    url="/images/testlauf/rolltreppe-nacht.jpg"
    url-mobil="/images/testlauf/rolltreppe-nacht-960.jpg"
    :position="{ y: 60 }"
    :ratio="3 / 4"
  >
    <h2 class="title is-4">Wo &amp; wann</h2>

    <div class="content">
      <p>
        <strong>Ruhr Museum, Zollverein Essen.</strong> Die orange Rolltreppe an
        der ehemaligen Kohlenwäsche, hinauf zum Museum – Industriekulisse
        inklusive.
      </p>

      <p>
        <strong>2027.</strong> Der genaue Termin folgt – wer sich einträgt,
        erfährt ihn zuerst.
      </p>
    </div>

    <div class="fixed-grid has-2-cols mb-5">
      <div class="grid">
        <figure class="cell image is-square">
          <Foto
            src="/images/testlauf/rolltreppe-aussen.jpg"
            :breite="1600"
            alt="Die verglaste Rolltreppe an der Kohlenwäsche von außen"
            class="has-radius-normal"
            loading="lazy"
          />
        </figure>
        <figure class="cell image is-square">
          <Foto
            src="/images/testlauf/ausblick-zollverein.jpg"
            :breite="1200"
            alt="Feuerwehrmann oben am Geländer, dahinter Herbstwald und die Schornsteine von Zollverein"
            class="has-radius-normal"
            loading="lazy"
          />
        </figure>
      </div>
    </div>

    <QuoteElement name="Manuel" department="BwF Laupheim">
      Das ist mal ne wilde Sache 🦾
    </QuoteElement>

    <h2 id="mitmachen" class="title is-4 mt-6">Sei dabei</h2>

    <div class="content">
      <p>
        Trag dich ein und sichere dir die Infos als Erste:r – wir melden uns per
        WhatsApp, sobald Termin und Anmeldung stehen. Deine Daten nutzen wir nur
        dafür ツ
      </p>

      <InterestForm />

      <p class="has-text-grey is-size-7 mt-5">
        <strong class="has-text-grey">Inspiration:</strong> In Budapest wird
        schon gegen die Rolltreppe gelaufen, siehe
        <a href="https://www.instagram.com/p/DY1t5xMC8JE/" target="_blank"
          >Instagram-Beitrag von Jánosa Bence</a
        >. Danke an Fabian für den Tipp!
      </p>
    </div>
  </ImageSection>
</template>

<style scoped>
/* Nur, was Bulma nicht mitbringt: object-fit, Sprungabstand */
.image img,
.image video {
  object-fit: cover;
}

.image video {
  cursor: pointer;
}

#mitmachen {
  scroll-margin-top: 1rem;
}
</style>
