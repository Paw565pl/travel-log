<script setup lang="ts">
import type { NuxtError } from "#app";

import { ICONS } from "@/constants/icons";

const _ = defineProps<{ error: NuxtError }>();

const handleError = async () => {
  await clearError({ redirect: "/dashboard" });
};
</script>

<template>
  <NuxtLayout>
    <section class="flex w-full flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
      <div class="flex size-20 items-center justify-center rounded-full bg-destructive/10">
        <Icon :name="ICONS.error" class="size-10 text-destructive" />
      </div>

      <div class="space-y-2">
        <h2 class="text-2xl font-bold tracking-tighter">Oops 😢</h2>
        <p class="max-w-lg text-balance text-muted-foreground">
          We are sorry, but an unexpected error has occurred.
        </p>
      </div>

      <UiButton variant="default" size="lg" class="mt-4" @click="handleError">
        Go to Dashboard
      </UiButton>
    </section>
  </NuxtLayout>
</template>
