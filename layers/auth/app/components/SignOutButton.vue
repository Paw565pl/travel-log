<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";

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
  <UiButton variant="outline" @click="signOut">Sign Out <Icon :name="ICONS.signOut" /></UiButton>
</template>
