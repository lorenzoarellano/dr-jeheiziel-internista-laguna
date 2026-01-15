<template>
  <div class="min-h-screen bg-gradient-to-br from-white via-primary-50/30 to-accent-50/20">
    <!-- Liquid Glass Background Elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div class="liquid-blob liquid-blob-primary w-96 h-96 -top-48 -left-48"></div>
      <div class="liquid-blob liquid-blob-secondary w-80 h-80 top-1/3 -right-40 animate-delay-200"></div>
      <div class="liquid-blob liquid-blob-accent w-72 h-72 bottom-1/4 left-1/4 animate-delay-400"></div>
    </div>

    <!-- Navbar -->
    <TheNavbar />

    <!-- Main Content -->
    <main class="relative z-10">
      <slot />
    </main>

    <!-- Footer -->
    <TheFooter />

    <!-- WhatsApp Floating Button -->
    <WhatsAppButton />

    <!-- Modal -->
    <TheModal />
  </div>
</template>

<script setup lang="ts">
// Layout is ready
</script>
