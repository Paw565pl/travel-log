import type { LocationLogEntity } from "@@/layers/location/app/lib/db/schema/location-logs";
import type {
  LocationEntity,
  LocationEntityWithLogs,
} from "@@/layers/location/app/lib/db/schema/locations";
import type { MapPoint } from "@@/layers/location/app/types/map-point";

type MapPointLngLat = Pick<MapPoint, "lat" | "long">;

export const useMapStore = defineStore("map", () => {
  const mapPoints = ref<MapPoint[]>([]);

  const activeMapPoint = ref<MapPointLngLat | null>(null);
  const selectMapPointLngLat = ref<MapPointLngLat | null>();

  const setLocationsMapPoints = (locations: LocationEntity[]) => {
    const points: MapPoint[] = locations.map((location) => ({
      id: location.id,
      name: location.name,
      description: location.description,
      lat: location.lat,
      long: location.long,
      to: { name: "dashboard-location-slug", params: { slug: location.slug } },
    }));

    mapPoints.value = points;
  };

  const setLocationLogsMapPoints = (location: LocationEntityWithLogs) => {
    const points: MapPoint[] = location.logs.map((log) => ({
      id: log.id,
      name: log.name,
      description: log.description,
      lat: log.lat,
      long: log.long,
      to: {
        name: "dashboard-location-slug-logId",
        params: { slug: location.slug, logId: log.id },
      },
    }));

    mapPoints.value = points;
  };

  const setLocationLogMapPoint = (locationSlug: string, locationLog: LocationLogEntity) => {
    const point: MapPoint = {
      id: locationLog.id,
      name: locationLog.name,
      description: locationLog.description,
      lat: locationLog.lat,
      long: locationLog.long,
      to: {
        name: "dashboard-location-slug-logId",
        params: { slug: locationSlug, logId: locationLog.id },
      },
    };

    mapPoints.value = [point];
  };

  const isActiveMapPoint = (mapPoint: MapPointLngLat | null) => {
    return (
      activeMapPoint.value?.lat === mapPoint?.lat && activeMapPoint.value?.long === mapPoint?.long
    );
  };

  return {
    mapPoints,
    activeMapPoint,
    selectMapPointLngLat,
    setLocationsMapPoints,
    setLocationLogsMapPoints,
    setLocationLogMapPoint,
    isActiveMapPoint,
  };
});
