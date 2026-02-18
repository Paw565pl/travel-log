import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";

export const useMapStore = defineStore("map", () => {
  const activeLocation = ref<LocationEntity | null>(null);

  const selectLocationLngLat = ref<{ lat: number; long: number } | null>();

  return {
    activeLocation,
    selectLocationLngLat,
  };
});
