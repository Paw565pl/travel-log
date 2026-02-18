<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
import { searchLocationSchema } from "@@/layers/location/app/schemas/search-location-schema";
import { useForm } from "@tanstack/vue-form";

const form = useForm({
  defaultValues: {
    query: "",
  },
  validators: {
    onSubmit: searchLocationSchema,
  },
  onSubmit: ({ value: formData }) => {
    console.log(formData);
  },
});
</script>

<template>
  <form class="w-full" @submit.prevent="form.handleSubmit">
    <form.Field name="query">
      <template #default="{ field }">
        <UiField :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
          <div class="flex items-center gap-2">
            <UiInputGroup>
              <UiInputGroupInput
                :id="field.name"
                aria-label="Search for a location"
                placeholder="Search for a location"
                :name="field.name"
                :model-value="field.state.value"
                :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                @blur="field.handleBlur"
                @input="field.handleChange($event.target.value)"
              />
              <UiInputGroupAddon>
                <Icon :name="ICONS.locationSearch" />
              </UiInputGroupAddon>
            </UiInputGroup>

            <form.Subscribe>
              <template #default="{ isSubmitting }">
                <UiButton type="submit" variant="secondary" :aria-disabled="isSubmitting"
                  >Search</UiButton
                >
              </template>
            </form.Subscribe>
          </div>

          <UiFieldError
            v-if="field.state.meta.isTouched && !field.state.meta.isValid"
            :errors="field.state.meta.errors"
          />
        </UiField>
      </template>
    </form.Field>
  </form>
</template>
