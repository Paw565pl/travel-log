<script lang="ts" setup>
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";
import { ICONS } from "@/constants/icons";

const signOut = async () =>
  await authClient.signOut({
    fetchOptions: {
      onSuccess: async () => {
        await navigateTo("/");
      },
    },
  });
</script>

<template>
  <UiButton @click="signOut">Sign Out <Icon :name="ICONS.signOut" /></UiButton>
</template>
