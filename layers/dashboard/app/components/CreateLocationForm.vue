<script lang="ts" setup>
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
import { locationSchema } from "@@/layers/dashboard/app/schemas/location-schema";
import { useForm } from "@tanstack/vue-form";

const form = useForm({
  defaultValues: {
    name: "",
    description: "",
    lat: "",
    long: "",
  },
  validators: {
    onSubmit: locationSchema,
  },
  onSubmit: ({ value: rawFormData }) => {
    const parsedFormData = {
      ...rawFormData,
      lat: Number(rawFormData.lat),
      long: Number(rawFormData.long),
      description: rawFormData.description.length > 0 ? rawFormData.description : null,
    };
    console.log(parsedFormData);
  },
});
</script>

<template>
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
                    :rows="6"
                    class="max-h-96 min-h-32 resize-none"
                    :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                  <InputGroupAddon align="block-end" class="justify-end">
                    <InputGroupText class="tabular-nums">
                      {{ field.state.value?.length || 0 }}/{{
                        locationSchema.shape.description.maxLength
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
                  <NumberField>
                    <NumberFieldContent>
                      <NumberFieldDecrement />
                      <NumberFieldInput
                        :id="field.name"
                        :name="field.name"
                        :model-value="field.state.value"
                        :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                        autocomplete="off"
                        @blur="field.handleBlur"
                        @input="field.handleChange($event.target.value)"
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
                  <NumberField>
                    <NumberFieldContent>
                      <NumberFieldDecrement />
                      <NumberFieldInput
                        :id="field.name"
                        :name="field.name"
                        :model-value="field.state.value"
                        :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                        autocomplete="off"
                        @blur="field.handleBlur"
                        @input="field.handleChange($event.target.value)"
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
        <Button type="submit" form="create-location-form"> Submit </Button>
      </Field>
    </CardFooter>
  </Card>
</template>
