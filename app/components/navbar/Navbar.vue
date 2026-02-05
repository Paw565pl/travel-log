<script lang="ts" setup>
import { ICONS } from "~/constants/icons";
</script>

<template>
  <nav class="flex items-center justify-between bg-secondary px-4 py-2 text-secondary-foreground">
    <NuxtLink to="/" class="text-xl"><h1>Travel Log</h1></NuxtLink>

    <div class="flex items-center gap-2">
      <UiButton variant="outline">Sign In <Icon :name="ICONS.signIn" /></UiButton>
      <NavbarThemeDropdownMenu />
    </div>
  </nav>
</template>
