<script lang="ts" setup>
import "vue-sonner/style.css";
import { Toaster } from "@/components/ui/sonner";
</script>

<template>
  <div class="flex min-h-screen flex-col text-pretty antialiased">
    <Navbar />

    <main class="container mx-auto flex flex-1 flex-col py-2 sm:py-4">
      <slot />
    </main>

    <Toaster />
  </div>
</template>
