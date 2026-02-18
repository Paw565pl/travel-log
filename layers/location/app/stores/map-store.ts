import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";

export const useMapStore = defineStore("map", () => {
  const activeLocation = ref<LocationEntity | null>(null);
  const shouldFlyTo = ref(false);
  const selectLocationLngLat = ref<{ lat: number; long: number } | null>();

  const setActiveLocation = (location: LocationEntity | null, flyTo: boolean = true) => {
    shouldFlyTo.value = flyTo;
    activeLocation.value = location;
  };

  return {
    activeLocation,
    shouldFlyTo,
    selectLocationLngLat,
    setActiveLocation,
  };
});
