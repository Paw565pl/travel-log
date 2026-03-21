<script lang="ts" setup>
import type { LocationLogEntity } from "@@/layers/location/app/lib/db/schema/location-logs";
import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import type { SearchLocationResult } from "@@/layers/location/app/types/search-location-result";
import type { DateRange } from "reka-ui";
import type { RouteLocationNormalizedGeneric } from "vue-router";

import {
  locationLogSchema,
  type LocationLogFormData,
} from "@@/layers/location/app/schemas/location-log-schema";
import { useMapStore } from "@@/layers/location/app/stores/map-store";
import { CalendarDate, getLocalTimeZone } from "@internationalized/date";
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
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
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
import { RangeCalendar } from "@/components/ui/range-calendar";
import { ICONS } from "@/constants/icons";

const {
  cardTitle,
  isSubmitPending,
  location,
  onSubmit,
  defaultValues = undefined,
} = defineProps<{
  readonly cardTitle: string;
  readonly isSubmitPending: boolean;
  readonly location: LocationEntity;
  readonly onSubmit: (formData: LocationLogFormData) => void;
  readonly defaultValues?: LocationLogEntity;
}>();

const router = useRouter();

const formDefaultValues: LocationLogFormData = {
  name: defaultValues?.name ?? "",
  description: defaultValues?.description ?? null,
  startedAt: defaultValues?.startedAt
    ? new Date(defaultValues.startedAt)
    : new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  endedAt: defaultValues?.endedAt ? new Date(defaultValues.endedAt) : new Date(),
  lat: defaultValues?.lat ?? location.lat,
  long: defaultValues?.long ?? location.long,
};
const form = useForm({
  defaultValues: formDefaultValues,
  validators: {
    onSubmit: locationLogSchema,
  },
  onSubmit: ({ value: formData }) => onSubmit(formData),
});

const dateRange = ref({
  start: new CalendarDate(
    formDefaultValues.startedAt.getFullYear(),
    formDefaultValues.startedAt.getMonth() + 1,
    formDefaultValues.startedAt.getDate(),
  ),
  end: new CalendarDate(
    formDefaultValues.endedAt.getFullYear(),
    formDefaultValues.endedAt.getMonth() + 1,
    formDefaultValues.endedAt.getDate(),
  ),
}) as Ref<DateRange>;
watch(dateRange, ({ start, end }) => {
  if (start) {
    form.setFieldValue("startedAt", start.toDate(getLocalTimeZone()));
  }

  if (end) {
    form.setFieldValue("endedAt", end.toDate(getLocalTimeZone()));
  }
});

const mapStore = useMapStore();
onMounted(() => {
  if (defaultValues) {
    mapStore.setLocationLogMapPoint(location.slug, defaultValues);
  } else {
    mapStore.setLocationsMapPoints([location]);
  }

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
    </CardHeader>

    <CardContent>
      <form id="location-log-form" @submit.prevent="form.handleSubmit">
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
                    :maxlength="locationLogSchema.shape.description.unwrap().maxLength"
                    class="max-h-108 min-h-36 resize-none"
                    autocomplete="off"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                  <InputGroupAddon align="block-end" class="justify-end">
                    <InputGroupText>
                      {{ field.state.value?.length || 0 }}/{{
                        locationLogSchema.shape.description.unwrap().maxLength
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

          <!-- RANGE CALENDAR -->
          <form.Field name="startedAt">
            <template #default="{ field: startedAtField }">
              <form.Field name="endedAt">
                <template #default="{ field: endedAtField }">
                  <Field
                    class="flex flex-col items-center justify-center"
                    :data-invalid="
                      (startedAtField.state.meta.isTouched && !startedAtField.state.meta.isValid) ||
                      (endedAtField.state.meta.isTouched && !endedAtField.state.meta.isValid)
                    "
                  >
                    <FieldLabel class="justify-center"> Select Start Date and End Date </FieldLabel>

                    <RangeCalendar
                      v-model="dateRange"
                      aria-label="Select Start Date and End Date"
                      class="w-fit! rounded-md border shadow-sm"
                      :number-of-months="1"
                      disable-days-outside-current-view
                    />

                    <FieldError
                      v-if="
                        startedAtField.state.meta.isTouched && !startedAtField.state.meta.isValid
                      "
                      :errors="startedAtField.state.meta.errors"
                      class="text-center"
                    />

                    <FieldError
                      v-if="endedAtField.state.meta.isTouched && !endedAtField.state.meta.isValid"
                      :errors="endedAtField.state.meta.errors"
                      class="text-center"
                    />
                  </Field>
                </template>
              </form.Field>
            </template>
          </form.Field>

          <div class="space-y-1">
            <div class="flex justify-between gap-3">
              <form.Field name="lat">
                <template #default="{ field }">
                  <Field :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
                    <FieldLabel :for="field.name">Latitude</FieldLabel>
                    <NumberField
                      :min="locationLogSchema.shape.lat.minValue ?? undefined"
                      :max="locationLogSchema.shape.lat.maxValue ?? undefined"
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
                      :min="locationLogSchema.shape.long.minValue ?? undefined"
                      :max="locationLogSchema.shape.long.maxValue ?? undefined"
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
              form="location-log-form"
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
