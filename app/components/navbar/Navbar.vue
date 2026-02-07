<script lang="ts" setup>
const { data: session } = await useSsrSession();
</script>

<template>
  <nav
    class="flex items-center justify-between bg-secondary px-2 py-2 text-secondary-foreground sm:px-4"
  >
    <div class="flex items-center justify-between gap-2">
      <slot name="mobile-sidebar-trigger" />
      <NuxtLink to="/" class="text-xl"><h1>Travel Log</h1></NuxtLink>
    </div>

    <div class="flex items-center gap-2">
      <SignInButton v-if="!session" />
      <div v-else class="flex items-center justify-center gap-2">
        <span>{{ session.user.name }}</span>
        <SignOutButton class="hidden md:inline-flex" />
      </div>

      <NavbarThemeDropdownMenu />
    </div>
  </nav>
</template>
