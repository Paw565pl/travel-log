import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";

export const useActiveLocationStore = defineStore("activeLocation", () => {
  const activeLocation = ref<LocationEntity | null>(null);
  const shouldFlyTo = ref(false);

  const setActiveLocation = (location: LocationEntity | null, flyTo: boolean = true) => {
    shouldFlyTo.value = flyTo;
    activeLocation.value = location;
  };

  return { activeLocation, shouldFlyTo, setActiveLocation };
});
