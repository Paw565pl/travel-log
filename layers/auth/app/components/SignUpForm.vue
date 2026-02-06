<script lang="ts" setup>
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";

const name = ref("");
const email = ref("");
const password = ref("");

const handleSubmit = async (e: SubmitEvent) => {
  e.preventDefault();

  await authClient.signUp.email({
    name: name.value,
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
      <label for="name">Name</label>
      <input id="name" v-model="name" type="text" name="name" class="border-2 border-accent" >
    </div>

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
        minlength="8"
        class="border-2 border-accent"
      >
    </div>

    <UiButton type="submit">Sign Up</UiButton>
  </form>

  <p class="text-center text-sm">
    Already have an account?
    <NuxtLink to="/sign-in" class="hover:underline">Sign In</NuxtLink>
  </p>
</template>
