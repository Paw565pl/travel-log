<script lang="ts" setup>
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import type { FetchError } from "ofetch";
import { toast } from "vue-sonner";
import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";

const { $csrfFetch } = useNuxtApp();
const handleSubmit = async (formData: LocationFormData) => {
  try {
    const insertedLocation = await $csrfFetch<LocationEntity>("/api/locations", {
      method: "POST",
      body: formData,
    });
    console.log(insertedLocation);

    toast.success("Location added successfully!");
    await navigateTo("/dashboard");
  } catch (e) {
    const error = e as FetchError;

    if (error.status === 409) toast.error(error.data.message);
    else toast.error("Something went wrong! Please try again later.");
  }
};
</script>

<template>
  <LocationForm card-title="Add location" @submit="handleSubmit" />
</template>
