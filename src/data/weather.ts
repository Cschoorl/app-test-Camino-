/**
 * The four weather types people pick from during the daily check-in, plus the
 * anonymised national percentages shown on the dashboard. Values match the
 * Figma designs; they stand in for what will later come from the backend.
 */
export type WeatherType = 'zon' | 'wolk' | 'regen' | 'onweer';

export type WeatherOption = {
  id: WeatherType;
  label: string;
  /** Icon box size from Figma, kept per-type because the artwork differs. */
  iconWidth: number;
  iconHeight: number;
};

export const weatherOptions: WeatherOption[] = [
  { id: 'zon', label: 'Zon', iconWidth: 38.59, iconHeight: 38 },
  { id: 'wolk', label: 'Wolk', iconWidth: 58.32, iconHeight: 41.66 },
  { id: 'regen', label: 'Regen', iconWidth: 42.07, iconHeight: 38 },
  { id: 'onweer', label: 'Onweer', iconWidth: 46.67, iconHeight: 38 },
];

export const nationalForecast: { id: WeatherType; label: string; percentage: number }[] = [
  { id: 'zon', label: 'Zon', percentage: 34 },
  { id: 'wolk', label: 'Wolk', percentage: 28 },
  { id: 'regen', label: 'Regen', percentage: 26 },
  { id: 'onweer', label: 'Onweer', percentage: 12 },
];
