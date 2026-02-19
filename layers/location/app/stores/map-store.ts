import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";

export const useMapStore = defineStore("map", () => {
  const locations = ref<LocationEntity[]>([]);
  const activeLocation = ref<LocationEntity | null>(null);

  const selectLocationLngLat = ref<{ lat: number; long: number } | null>();

  return {
    locations,
    activeLocation,
    selectLocationLngLat,
  };
});
