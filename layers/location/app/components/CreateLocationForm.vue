<script lang="ts" setup>
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";

import { toast } from "vue-sonner";

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { mutate: createLocation, isPending } = useCreateUserLocation(userId);

const handleSubmit = (formData: LocationFormData) => {
  createLocation(formData, {
    onSuccess: async (createdLocation) => {
      toast.success("Location added successfully!");
      await navigateTo(`/dashboard/location/${createdLocation.slug}`);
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
