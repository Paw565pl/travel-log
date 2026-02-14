<script lang="ts" setup>
import "vue-sonner/style.css";
import { Toaster } from "@/components/ui/sonner";
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <Navbar />

    <main class="container mx-auto flex flex-1 flex-col py-2 sm:py-6">
      <slot />
    </main>

    <Toaster :close-button="true" />
  </div>
</template>
