<script setup lang="ts">
const colorMode = useColorMode();
</script>

<template>
  <UiDropdownMenu>
    <UiDropdownMenuTrigger as-child>
      <UiButton variant="outline" aria-label="Open theme dropdown menu">
        <Icon
          name="lucide:sun"
          class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
        />
        <Icon
          name="lucide:moon"
          class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
        />
        <span class="sr-only">Toggle theme</span>
      </UiButton>
    </UiDropdownMenuTrigger>
    <UiDropdownMenuContent align="end">
      <UiDropdownMenuItem aria-label="Switch to light mode" @click="colorMode.preference = 'light'">
        Light
      </UiDropdownMenuItem>
      <UiDropdownMenuItem aria-label="Switch to dark mode" @click="colorMode.preference = 'dark'">
        Dark
      </UiDropdownMenuItem>
      <UiDropdownMenuItem
        aria-label="Switch to system theme"
        @click="colorMode.preference = 'system'"
      >
        System
      </UiDropdownMenuItem>
    </UiDropdownMenuContent>
  </UiDropdownMenu>
</template>
