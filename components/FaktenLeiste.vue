<!-- Faktenleiste als Bulma-Level, Akzent in der Primärfarbe.
     fakten: [{ heading, title, sub? }], gleiche Felder wie in eskalation-frankfurt. -->
<script setup>
defineProps({ fakten: { type: Array, required: true } });
</script>

<template>
  <div class="level is-mobile is-align-items-flex-start fakten-leiste py-5">
    <div
      v-for="f in fakten"
      :key="f.heading + f.title"
      class="level-item has-text-centered px-1"
    >
      <div>
        <p class="is-size-7 is-uppercase has-text-grey mb-2">{{ f.heading }}</p>
        <p class="title is-3 is-size-4-mobile has-text-primary mb-0">
          {{ f.title }}
        </p>
        <p v-if="f.sub" class="is-size-7 has-text-grey mt-2">{{ f.sub }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Bulma hat keine Helfer für Rahmenlinien und gleich breite Level-Spalten */
.fakten-leiste {
  border-top: 3px solid var(--bulma-primary);
}

.level-item {
  flex: 1 1 0;
  min-width: 0;
}
</style>
