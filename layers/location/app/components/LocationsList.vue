<script lang="ts" setup>
import { ICONS } from "@/constants/icons";

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations, isFetching, error, suspense } = useFetchUserLocations(userId);
onServerPrefetch(async () => await suspense());

if (error.value) throw error.value;
</script>

<template>
  <h2 class="text-2xl">Your Locations</h2>

  <section v-if="isFetching || !locations" class="flex gap-3 overflow-auto pb-2">
    <UiSkeleton v-for="n in 4" :key="n" class="min-h-48 min-w-64" />
  </section>

  <section v-else-if="locations.length > 0" class="flex shrink-0 gap-3 overflow-auto pb-2">
    <UiCard v-for="location in locations" :key="location.id" class="min-h-48 min-w-64">
      <UiCardHeader>
        <UiCardTitle>{{ location.name }}</UiCardTitle>
        <UiCardDescription as="div">
          <dl>
            <div class="flex gap-1">
              <dt>Latitude:</dt>
              <dd>{{ location.lat }}</dd>
            </div>

            <div class="flex gap-1">
              <dt>Longitude:</dt>
              <dd>{{ location.long }}</dd>
            </div>
          </dl>
        </UiCardDescription>
      </UiCardHeader>
      <UiCardContent class="flex-1 break-all">
        {{ location.description ?? "No description" }}
      </UiCardContent>
      <UiCardFooter>Footer</UiCardFooter>
    </UiCard>
  </section>

  <section v-else class="space-y-2">
    <p>Add a location to get started</p>

    <NuxtLink to="/dashboard/add">
      <UiButton>
        Add Location
        <Icon :name="ICONS.addLocation" />
      </UiButton>
    </NuxtLink>
  </section>
</template>
