<script setup>
import "@johnmorrisdotca/dotastra";

defineProps({ title: String, line: String });
</script>

<template>
  <h1>{{ title }}</h1>
  <p>{{ line }}</p>
</template>

<style scoped>
h1,
p {
  font-family: "Dotastra Nova", sans-serif;
  font-weight: 700;
  font-synthesis: none;
}

p {
  font-family: "Dotastra Roma", sans-serif;
  font-weight: 400;
}
</style>
