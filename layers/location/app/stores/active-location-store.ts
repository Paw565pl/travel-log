import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";

export const useActiveLocationStore = defineStore("activeLocation", () => {
  const activeLocation = ref<LocationEntity | null>(null);

  return { activeLocation };
});
