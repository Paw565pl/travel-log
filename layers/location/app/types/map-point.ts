import type { RouteLocationRaw } from "vue-router";

export interface MapPoint {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly lat: number;
  readonly long: number;
  readonly to: RouteLocationRaw;
}
