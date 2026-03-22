<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
</script>

<template>
  <UiButton as-child>
    <NuxtLink to="/sign-in"> Sign In <Icon :name="ICONS.signIn" /> </NuxtLink>
  </UiButton>
</template>
