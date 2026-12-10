import type { Area, Vehicle, Weekday } from "@/lib/data/types";
import type { TranslationKey } from "@/lib/i18n/types";
import {
  BikeIcon,
  CarFrontIcon,
  CarTaxiFrontIcon,
  FootprintsIcon,
  type LucideIcon,
} from "lucide-react";
import { ScooterIcon } from "lucide-react";

const AREA_KEYS: Record<Area, string> = {
  Moratuwa: "moratuwa",
  Katubedda: "katubedda",
  Ratmalana: "ratmalana",
  "Mount Lavinia": "mountLavinia",
  Dehiwala: "dehiwala",
};

export const areaKey = (area: Area) =>
  `data.area.${AREA_KEYS[area]}` as TranslationKey;
export const weekdayShortKey = (day: Weekday) =>
  `data.weekdayShort.${day}` as TranslationKey;
export const weekdayPluralKey = (day: Weekday) =>
  `data.weekdayPlural.${day}` as TranslationKey;
export const vehicleKey = (vehicle: Vehicle) =>
  `lab.vehicle.${vehicle}` as TranslationKey;

export const VEHICLE_ICONS: Record<Vehicle, LucideIcon> = {
  walk: FootprintsIcon,
  bicycle: BikeIcon,
  scooter: ScooterIcon,
  three_wheeler: CarTaxiFrontIcon,
  car: CarFrontIcon,
};
