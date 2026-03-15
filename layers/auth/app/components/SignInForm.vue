<script lang="ts" setup>
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";
import { signInSchema } from "@@/layers/auth/app/schemas/sign-in-schema";
import { useForm } from "@tanstack/vue-form";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const { csrf } = useCsrf();
const form = useForm({
  defaultValues: {
    email: "",
    password: "",
  },
  validators: {
    onSubmit: signInSchema,
    onChange: signInSchema,
  },
  onSubmit: async ({ value: { email, password } }) => {
    await authClient.signIn.email({
      email,
      password,
      fetchOptions: {
        onSuccess: async () => {
          await navigateTo("/dashboard");
          toast.success("You have successfully signed in!");
        },
        onError: ({ error }) => {
          const errorCode: keyof typeof authClient.$ERROR_CODES = error.code;

          if (errorCode === "INVALID_EMAIL_OR_PASSWORD") toast.error("Invalid email or password.");
          else toast.error("Something went wrong! Please try again later.");
        },
        headers: {
          "csrf-token": csrf,
        },
      },
    });
  },
});
</script>

<template>
  <section class="px-2 sm:px-4">
    <Card class="mx-auto w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
      </CardHeader>
      <CardContent>
        <form id="sign-in-form" @submit.prevent="form.handleSubmit">
          <FieldGroup>
            <form.Field name="email">
              <template #default="{ field }">
                <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                  <FieldLabel :for="field.name">Email</FieldLabel>
                  <Input
                    :id="field.name"
                    :name="field.name"
                    :model-value="field.state.value"
                    :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                    placeholder="john.doe@example.com"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                </Field>
              </template>
            </form.Field>

            <form.Field name="password">
              <template #default="{ field }">
                <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                  <FieldLabel :for="field.name">Password</FieldLabel>
                  <Input
                    :id="field.name"
                    type="password"
                    :name="field.name"
                    :model-value="field.state.value"
                    :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                    autocomplete="off"
                    placeholder="********"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                </Field>
              </template>
            </form.Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter class="flex-col gap-3">
        <form.Subscribe>
          <template #default="{ isFormValid, isPristine, isSubmitting }">
            <Button
              type="submit"
              form="sign-in-form"
              :aria-disabled="!isFormValid || isPristine || isSubmitting"
              >Sign In</Button
            >
          </template>
        </form.Subscribe>

        <p class="text-center text-sm text-muted-foreground">
          <span> Already have an account? </span>
          <NuxtLink to="/sign-up" class="hover:text-foreground hover:underline">Sign Up</NuxtLink>
        </p>
      </CardFooter>
    </Card>
  </section>
</template>
