<script lang="ts" setup>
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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/number-field";
import { locationSchema } from "@@/layers/location/app/schemas/location-schema";
import { useForm } from "@tanstack/vue-form";
import type { FetchError } from "ofetch";
import type { RouteLocationNormalizedGeneric } from "vue-router";
import { toast } from "vue-sonner";
import type z from "zod";

const defaultValues: z.infer<typeof locationSchema> = {
  name: "",
  description: null,
  lat: 0,
  long: 0,
};

const { $csrfFetch } = useNuxtApp();
const form = useForm({
  defaultValues,
  validators: {
    onSubmit: locationSchema,
  },
  onSubmit: async ({ value: formData }) => {
    try {
      const insertedLocation = await $csrfFetch("/api/locations", {
        method: "POST",
        body: formData,
      });
      console.log(insertedLocation);

      toast.success("Location added successfully!");
      await navigateTo("/dashboard");
    } catch (e) {
      const error = e as FetchError;

      if (error.status === 409) toast.error("Location with given name already exists.");
      else toast.error("Something went wrong! Please try again later.");
    }
  },
});

const isDialogOpen = ref(false);
const navigationTarget = ref<RouteLocationNormalizedGeneric | null>(null);

const onCancel = () => {
  isDialogOpen.value = false;
  navigationTarget.value = null;
};
const onConfirm = async () => await navigateTo(navigationTarget.value);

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
        <AlertDialogCancel @click="onCancel">Cancel</AlertDialogCancel>
        <AlertDialogAction @click="onConfirm">Continue</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>

  <Card class="mx-auto w-full sm:max-w-md">
    <CardHeader>
      <CardTitle>Add Location</CardTitle>
      <CardDescription>
        A location is a place you have traveled or will travel to. It can be a city, country, state
        or point of interest. You can add specific times you visited this location after adding it.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <form id="create-location-form" @submit.prevent="form.handleSubmit">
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
                  autocomplete="off"
                  @blur="field.handleBlur"
                  @input="field.handleChange($event.target.value)"
                />
                <FieldError
                  v-if="field.state.meta.isTouched && !field.state.meta.isValid"
                  :errors="field.state.meta.errors"
                />
              </Field>
            </template>
          </form.Field>

          <form.Field name="description">
            <template #default="{ field }">
              <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                <FieldLabel :for="field.name">Description</FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    :id="field.name"
                    :name="field.name"
                    :model-value="field.state.value"
                    :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                    :rows="6"
                    :maxlength="locationSchema.shape.description.unwrap().maxLength"
                    class="max-h-108 min-h-36 resize-none"
                    autocomplete="off"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                  <InputGroupAddon align="block-end" class="justify-end">
                    <InputGroupText>
                      {{ field.state.value?.length || 0 }}/{{
                        locationSchema.shape.description.unwrap().maxLength
                      }}
                      characters
                    </InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError
                  v-if="field.state.meta.isTouched && !field.state.meta.isValid"
                  :errors="field.state.meta.errors"
                />
              </Field>
            </template>
          </form.Field>

          <FieldSeparator />

          <div class="flex justify-between gap-3">
            <form.Field name="lat">
              <template #default="{ field }">
                <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                  <FieldLabel :for="field.name">Latitude</FieldLabel>
                  <NumberField
                    :min="locationSchema.shape.lat.minValue ?? undefined"
                    :max="locationSchema.shape.lat.maxValue ?? undefined"
                    :model-value="field.state.value"
                    :step="0.000001"
                    :format-options="{
                      useGrouping: false,
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 15,
                    }"
                    @update:model-value="(v) => field.handleChange(v)"
                  >
                    <NumberFieldContent>
                      <NumberFieldDecrement />
                      <NumberFieldInput
                        :id="field.name"
                        :name="field.name"
                        :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                        autocomplete="off"
                        @blur="field.handleBlur"
                      />
                      <NumberFieldIncrement />
                    </NumberFieldContent>
                  </NumberField>
                  <FieldError
                    v-if="field.state.meta.isTouched && !field.state.meta.isValid"
                    :errors="field.state.meta.errors"
                  />
                </Field>
              </template>
            </form.Field>

            <form.Field name="long">
              <template #default="{ field }">
                <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                  <FieldLabel :for="field.name">Longitude</FieldLabel>
                  <NumberField
                    :min="locationSchema.shape.long.minValue ?? undefined"
                    :max="locationSchema.shape.long.maxValue ?? undefined"
                    :model-value="field.state.value"
                    :step="0.000001"
                    :format-options="{
                      useGrouping: false,
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 15,
                    }"
                    @update:model-value="(v) => field.handleChange(v)"
                  >
                    <NumberFieldContent>
                      <NumberFieldDecrement />
                      <NumberFieldInput
                        :id="field.name"
                        :name="field.name"
                        :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                        autocomplete="off"
                        @blur="field.handleBlur"
                      />
                      <NumberFieldIncrement />
                    </NumberFieldContent>
                  </NumberField>
                  <FieldError
                    v-if="field.state.meta.isTouched && !field.state.meta.isValid"
                    :errors="field.state.meta.errors"
                  />
                </Field>
              </template>
            </form.Field>
          </div>
        </FieldGroup>
      </form>
    </CardContent>

    <CardFooter>
      <Field orientation="horizontal" class="flex justify-between">
        <Button type="button" variant="outline" @click="form.reset()"> Reset </Button>

        <form.Subscribe>
          <template #default="{ isSubmitting }">
            <Button type="submit" form="create-location-form" :aria-disabled="isSubmitting"
              >Add</Button
            >
          </template>
        </form.Subscribe>
      </Field>
    </CardFooter>
  </Card>
</template>
