<script lang="ts" setup>
import type { RouteLocationNormalizedGeneric } from "vue-router";

import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";
import {
  signUpSchema,
  type PasswordValidationIssue,
} from "@@/layers/auth/app/schemas/sign-up-schema";
import { useForm } from "@tanstack/vue-form";
import { toast } from "vue-sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const { csrf } = useCsrf();
const form = useForm({
  defaultValues: {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  },
  validators: {
    onSubmit: signUpSchema,
    onChange: signUpSchema,
  },
  onSubmit: async ({ value: { name, email, password, confirmPassword: _ } }) => {
    await authClient.signUp.email({
      name,
      email,
      password,
      fetchOptions: {
        onSuccess: async () => {
          await navigateTo("/dashboard");
          toast.success("You have successfully signed up!");
        },
        onError: ({ error }) => {
          const errorCode: keyof typeof authClient.$ERROR_CODES = error.code;

          if (errorCode === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL")
            toast.error("User with this email already exists. Please use another email.");
          else toast.error("Something went wrong! Please try again later.");
        },
        headers: {
          "csrf-token": csrf,
        },
      },
    });
  },
});

const isDialogOpen = ref(false);
const navigationTarget = ref<RouteLocationNormalizedGeneric | null>(null);

const handleCancel = () => {
  isDialogOpen.value = false;
  navigationTarget.value = null;
};
const handleConfirm = async () => {
  if (navigationTarget.value) {
    await navigateTo(navigationTarget.value);
  }
};

onBeforeRouteLeave((to) => {
  if (navigationTarget.value === to) return true;

  if (
    form.state.isDirty &&
    !(form.state.isSubmitting || form.state.isSubmitted) &&
    !isDialogOpen.value
  ) {
    isDialogOpen.value = true;
    navigationTarget.value = to;

    return false;
  }
});
</script>

<template>
  <AlertDialog :open="isDialogOpen">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Are you sure you want to leave?</AlertDialogTitle>
        <AlertDialogDescription> All unsaved changes will be lost. </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel @click="handleCancel">Cancel</AlertDialogCancel>
        <AlertDialogAction @click="handleConfirm">Continue</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>

  <section class="px-2 sm:px-4">
    <Card class="mx-auto w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
      </CardHeader>
      <CardContent>
        <form id="sign-up-form" @submit.prevent="form.handleSubmit">
          <FieldGroup>
            <form.Field name="name">
              <template #default="{ field }">
                <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                  <FieldLabel :for="field.name">Name</FieldLabel>
                  <Input
                    :id="field.name"
                    :name="field.name"
                    :model-value="field.state.value"
                    :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                    placeholder="John Doe"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                  <FieldDescription>Choose a unique username for your account.</FieldDescription>
                  <FieldError
                    v-if="field.state.meta.isTouched && !field.state.meta.isValid"
                    :errors="field.state.meta.errors"
                  />
                </Field>
              </template>
            </form.Field>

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
                  <FieldDescription>Use your email to sign in later.</FieldDescription>
                  <FieldError
                    v-if="field.state.meta.isTouched && !field.state.meta.isValid"
                    :errors="field.state.meta.errors"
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
                  <FieldDescription as="div">
                    <ul class="flex list-disc flex-col gap-1 pl-4 text-sm">
                      <li
                        :class="{
                          'text-destructive':
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid &&
                            field.state.meta.errors.some((e) => {
                              const validationIssue = e as PasswordValidationIssue;
                              return (
                                validationIssue.code === 'too_small' ||
                                validationIssue.code === 'too_long'
                              );
                            }),
                        }"
                      >
                        Must be between 8 and 128 characters.
                      </li>
                      <li
                        :class="{
                          'text-destructive':
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid &&
                            field.state.meta.errors.some(
                              (e) =>
                                (e as PasswordValidationIssue).params?.details ===
                                'lowercaseRequired',
                            ),
                        }"
                      >
                        Must contain at least one lowercase letter.
                      </li>
                      <li
                        :class="{
                          'text-destructive':
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid &&
                            field.state.meta.errors.some(
                              (e) =>
                                (e as PasswordValidationIssue).params?.details ===
                                'uppercaseRequired',
                            ),
                        }"
                      >
                        Must contain at least one uppercase letter.
                      </li>
                      <li
                        :class="{
                          'text-destructive':
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid &&
                            field.state.meta.errors.some(
                              (e) =>
                                (e as PasswordValidationIssue).params?.details === 'digitRequired',
                            ),
                        }"
                      >
                        Must contain at least one digit.
                      </li>
                      <li
                        :class="{
                          'text-destructive':
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid &&
                            field.state.meta.errors.some(
                              (e) =>
                                (e as PasswordValidationIssue).params?.details ===
                                'specialRequired',
                            ),
                        }"
                      >
                        Must contain at least one special character.
                      </li>
                    </ul>
                  </FieldDescription>
                </Field>
              </template>
            </form.Field>

            <form.Field name="confirmPassword">
              <template #default="{ field }">
                <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                  <FieldLabel :for="field.name">Confirm Password</FieldLabel>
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
                  <FieldDescription> Please confirm your password. </FieldDescription>
                  <FieldError
                    v-if="field.state.meta.isTouched && !field.state.meta.isValid"
                    :errors="field.state.meta.errors"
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
              form="sign-up-form"
              :aria-disabled="!isFormValid || isPristine || isSubmitting"
              >Sign Up</Button
            >
          </template>
        </form.Subscribe>

        <p class="text-center text-sm text-muted-foreground">
          <span> Already have an account? </span>
          <NuxtLink to="/sign-in" class="hover:text-foreground hover:underline">Sign In</NuxtLink>
        </p>
      </CardFooter>
    </Card>
  </section>
</template>
