import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";

export const useActiveLocationStore = defineStore("activeLocation", () => {
  const activeLocation = ref<LocationEntity | null>(null);
  const shouldFlyTo = ref(false);

  const setActiveLocation = (location: LocationEntity | null, flyTo: boolean = true) => {
    activeLocation.value = location;
    shouldFlyTo.value = flyTo;
  };

  return { activeLocation, shouldFlyTo, setActiveLocation };
});
