<script lang="ts" setup>
import { ICONS } from "~/constants/icons";
</script>

<template>
  <section class="mt-6 flex min-h-96 w-full flex-col items-center justify-center bg-secondary">
    <div class="max-w-xl space-y-6 py-4 text-center">
      <h2 class="text-5xl font-bold">Travel Log</h2>

      <p>
        Keep track of your travels and adventures with this simple travel log app. Add locations,
        photos, and notes to create a digital journal of your journeys.
      </p>

      <UiButton>Sign In <Icon :name="ICONS.signIn" /></UiButton>
    </div>
  </section>
</template>
