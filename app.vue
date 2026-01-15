<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
// App entry point
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk 
      ? `${titleChunk} | Dr. Jeheiziel Palacios - Médico Internista` 
      : 'Dr. Jeheiziel Palacios Quiñonez | Médico Internista en Torreón y Gómez Palacio'
  }
})
</script>
