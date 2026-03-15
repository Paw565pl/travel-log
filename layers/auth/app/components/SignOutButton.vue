<script lang="ts" setup>
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";

import { ICONS } from "@/constants/icons";

const { csrf } = useCsrf();

const handleSignOut = async () =>
  await authClient.signOut({
    fetchOptions: {
      onSuccess: async () => {
        await navigateTo("/");
      },
      headers: {
        "csrf-token": csrf,
      },
    },
  });
</script>

<template>
  <UiButton variant="outline" @click="handleSignOut"
    >Sign Out <Icon :name="ICONS.signOut"
  /></UiButton>
</template>
