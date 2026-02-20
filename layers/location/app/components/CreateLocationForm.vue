<script lang="ts" setup>
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import { toast } from "vue-sonner";

const { mutate: createLocation, isPending } = useCreateLocation();

const handleSubmit = (formData: LocationFormData) => {
  createLocation(formData, {
    onSuccess: async (insertedLocation) => {
      toast.success("Location added successfully!");
      await navigateTo(`/dashboard/location/${insertedLocation.slug}`);
    },
    onError: (error) => {
      if (error.status === 409) toast.error(error.data.message);
      else toast.error("Something went wrong! Please try again later.");
    },
  });
};
</script>

<template>
  <LocationForm card-title="Add location" :is-submit-pending="isPending" @submit="handleSubmit" />
</template>
