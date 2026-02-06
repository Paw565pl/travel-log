<script lang="ts" setup>
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";

const email = ref("");
const password = ref("");

const handleSubmit = async (e: SubmitEvent) => {
  e.preventDefault();

  await authClient.signIn.email({
    email: email.value,
    password: password.value,
    fetchOptions: {
      onSuccess: async () => {
        await navigateTo("/dashboard");
      },
    },
  });
};
</script>

<template>
  <form class="space-y-4" @submit="handleSubmit">
    <div class="flex flex-col">
      <label for="email">Email</label>
      <input id="email" v-model="email" type="email" name="email" class="border-2 border-accent" >
    </div>

    <div class="flex flex-col">
      <label for="password">Password</label>
      <input
        id="password"
        v-model="password"
        type="password"
        name="password"
        class="border-2 border-accent"
      >
    </div>

    <UiButton type="submit">Sign In</UiButton>
  </form>

  <p class="text-center text-sm">
    Don't have an account? <NuxtLink to="/sign-up" class="hover:underline">Sign up</NuxtLink>
  </p>
</template>
