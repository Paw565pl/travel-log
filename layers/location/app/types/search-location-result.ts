export interface SearchLocationResult {
  readonly place_id: number;
  readonly licence: string;
  readonly osm_type: string;
  readonly osm_id: number;
  readonly lat: string;
  readonly lon: string;
  readonly category: string;
  readonly type: string;
  readonly place_rank: number;
  readonly importance: number;
  readonly addresstype: string;
  readonly name: string;
  readonly display_name: string;
  readonly boundingbox: string[];
}
