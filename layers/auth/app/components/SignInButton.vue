<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
</script>

<template>
  <NuxtLink to="/sign-in">
    <UiButton>Sign In <Icon :name="ICONS.signIn" /></UiButton>
  </NuxtLink>
</template>
