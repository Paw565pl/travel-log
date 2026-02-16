<script lang="ts" setup>
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import { toast } from "vue-sonner";

const { mutate: createLocation } = useCreateLocation();

const handleSubmit = (formData: LocationFormData) => {
  createLocation(formData, {
    onSuccess: async (insertedLocation) => {
      // TODO: add redirect to details page
      console.log(insertedLocation);

      toast.success("Location added successfully!");
      await navigateTo("/dashboard");
    },
    onError: (error) => {
      if (error.status === 409) toast.error(error.data.message);
      else toast.error("Something went wrong! Please try again later.");
    },
  });
};
</script>

<template>
  <LocationForm card-title="Add location" @submit="handleSubmit" />
</template>
