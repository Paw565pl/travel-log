<script lang="ts" setup>
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";

const { data: session } = await authClient.useSession(useFetch);
</script>

<template>
  <nav class="flex items-center justify-between bg-secondary px-4 py-2 text-secondary-foreground">
    <NuxtLink to="/" class="text-xl"><h1>Travel Log</h1></NuxtLink>

    <div class="flex items-center gap-2">
      <SignInButton v-if="!session" />
      <div v-else class="flex items-center justify-center gap-2">
        <span>{{ session.user.name }}</span>
        <SignOutButton />
      </div>

      <NavbarThemeDropdownMenu />
    </div>
  </nav>
</template>
