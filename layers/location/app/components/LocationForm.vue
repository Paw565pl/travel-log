<script lang="ts" setup>
import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import type { SearchLocationResult } from "@@/layers/location/app/types/search-location-result";
import type { RouteLocationNormalizedGeneric } from "vue-router";

import { CENTER_LOCATION } from "@@/layers/location/app/constants/map";
import {
  locationSchema,
  type LocationFormData,
} from "@@/layers/location/app/schemas/location-schema";
import { useMapStore } from "@@/layers/location/app/stores/map-store";
import { useForm } from "@tanstack/vue-form";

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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { NumberField, NumberFieldContent, NumberFieldInput } from "@/components/ui/number-field";
import { ICONS } from "@/constants/icons";

const {
  cardTitle,
  isSubmitPending,
  onSubmit,
  defaultValues = undefined,
} = defineProps<{
  readonly cardTitle: string;
  readonly isSubmitPending: boolean;
  readonly onSubmit: (formData: LocationFormData) => void;
  readonly defaultValues?: LocationEntity;
}>();

const router = useRouter();

const formDefaultValues: LocationFormData = {
  name: defaultValues?.name ?? "",
  description: defaultValues?.description ?? null,
  lat: defaultValues?.lat ?? CENTER_LOCATION.lat,
  long: defaultValues?.long ?? CENTER_LOCATION.lng,
};
const form = useForm({
  defaultValues: formDefaultValues,
  validators: {
    onSubmit: locationSchema,
  },
  onSubmit: ({ value: formData }) => onSubmit(formData),
});

const mapStore = useMapStore();
onMounted(() => {
  mapStore.mapPoints = [];
  mapStore.selectMapPointLngLat = {
    lat: formDefaultValues.lat,
    long: formDefaultValues.long,
  };
});

// select marker to input
watchEffect(() => {
  const isSame =
    mapStore.selectMapPointLngLat?.lat === formDefaultValues.lat &&
    mapStore.selectMapPointLngLat?.long === formDefaultValues.long;

  if (mapStore.selectMapPointLngLat && !isSame) {
    form.setFieldValue("lat", mapStore.selectMapPointLngLat.lat);
    form.setFieldValue("long", mapStore.selectMapPointLngLat.long);
  }
});

// input to select marker
const currentLat = form.useStore((state) => state.values.lat);
const currentLong = form.useStore((state) => state.values.long);
watch([currentLat, currentLong], ([currentLat, currentLong]) => {
  mapStore.selectMapPointLngLat = {
    lat: currentLat,
    long: currentLong,
  };
});

const handleSearchResultSelected = (searchResult: SearchLocationResult) => {
  form.setFieldValue("name", searchResult.display_name);
  form.setFieldValue("lat", Number(searchResult.lat));
  form.setFieldValue("long", Number(searchResult.lon));
};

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
  if (navigationTarget.value === to) {
    mapStore.selectMapPointLngLat = null;
    return true;
  }

  if (
    form.state.isDirty &&
    !(form.state.isSubmitting || form.state.isSubmitted) &&
    !isDialogOpen.value
  ) {
    isDialogOpen.value = true;
    navigationTarget.value = to;

    return false;
  }

  mapStore.selectMapPointLngLat = null;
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

  <Card class="mx-auto w-full sm:max-w-md">
    <CardHeader>
      <CardTitle>{{ cardTitle }}</CardTitle>
      <CardDescription>
        A location is a place you have traveled or will travel to. It can be a city, country, state
        or point of interest. You can add specific times you visited this location after adding it.
      </CardDescription>
    </CardHeader>

    <CardContent>
      <form id="location-form" @submit.prevent="form.handleSubmit">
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

          <div class="space-y-1">
            <div class="flex justify-between gap-3">
              <form.Field name="lat">
                <template #default="{ field }">
                  <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                    <FieldLabel :for="field.name">Latitude</FieldLabel>
                    <NumberField
                      :min="locationSchema.shape.lat.minValue ?? undefined"
                      :max="locationSchema.shape.lat.maxValue ?? undefined"
                      :model-value="field.state.value"
                      :format-options="{
                        useGrouping: false,
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 15,
                      }"
                      @update:model-value="(v) => field.handleChange(v)"
                    >
                      <NumberFieldContent>
                        <NumberFieldInput
                          :id="field.name"
                          :name="field.name"
                          :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                          autocomplete="off"
                          @blur="field.handleBlur"
                        />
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
                      :format-options="{
                        useGrouping: false,
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 15,
                      }"
                      @update:model-value="(v) => field.handleChange(v)"
                    >
                      <NumberFieldContent>
                        <NumberFieldInput
                          :id="field.name"
                          :name="field.name"
                          :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                          autocomplete="off"
                          @blur="field.handleBlur"
                        />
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
            <FieldDescription
              >Drag the
              <Icon :name="ICONS.mapLocation" class="inline size-5 text-muted-foreground" />
              marker to your desired location, double click on the map or search for a location
              below.</FieldDescription
            >
          </div>
        </FieldGroup>
      </form>
    </CardContent>

    <CardFooter class="flex-col gap-4">
      <Field orientation="horizontal" class="flex justify-between">
        <Button type="button" variant="outline" @click="router.back()"> Cancel </Button>

        <form.Subscribe>
          <template #default="{ isSubmitting }">
            <Button
              type="submit"
              form="location-form"
              :aria-disabled="isSubmitting || isSubmitPending"
              >Save</Button
            >
          </template>
        </form.Subscribe>
      </Field>

      <FieldSeparator class="w-full" />

      <LocationSearchForm @search-result-selected="handleSearchResultSelected" />
    </CardFooter>
  </Card>
</template>
