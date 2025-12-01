/**
 * Data transformation utilities for safe type conversion
 * Handles null/undefined values and type mismatches
 */

import { House } from '@monorepo/database';
import { CardHouseType } from '@customTypes/CardHouseType';
import { isValidString, isValidNumber, isValidArray, isValidTimestamp } from './typeGuards';

/**
 * Normalizes a timestamp value to a number (milliseconds since epoch)
 * Handles both string (ISO) and number formats
 */
export function normalizeTimestamp(
  value: string | number | null | undefined,
  defaultValue: number = 0
): number {
  if (value === null || value === undefined) {
    return defaultValue;
  }

  if (typeof value === 'number') {
    return isValidNumber(value) ? value : defaultValue;
  }

  if (typeof value === 'string') {
    // Try parsing as ISO string first
    const parsed = Date.parse(value);
    if (!isNaN(parsed)) {
      return parsed;
    }
    // Try parsing as numeric string
    const numeric = Number(value);
    if (!isNaN(numeric) && isFinite(numeric)) {
      return numeric;
    }
  }

  return defaultValue;
}

/**
 * Normalizes a string value with a default fallback
 */
export function normalizeString(
  value: string | null | undefined,
  defaultValue: string = ''
): string {
  if (value === null || value === undefined) {
    return defaultValue;
  }
  return isValidString(value) ? value : defaultValue;
}

/**
 * Normalizes a number value with a default fallback
 */
export function normalizeNumber(
  value: number | null | undefined,
  defaultValue: number = 0
): number {
  if (value === null || value === undefined) {
    return defaultValue;
  }
  return isValidNumber(value) ? value : defaultValue;
}

/**
 * Normalizes an array value with a default fallback
 */
export function normalizeArray<T>(
  value: T[] | null | undefined,
  defaultValue: T[] = []
): T[] {
  if (value === null || value === undefined) {
    return defaultValue;
  }
  return isValidArray<T>(value) ? value : defaultValue;
}

/**
 * Safely gets the first image from an images array
 */
export function getFirstImage(
  images: string[] | null | undefined,
  defaultValue: string = ''
): string {
  const imageArray = normalizeArray(images);
  return imageArray.length > 0 && isValidString(imageArray[0]) ? imageArray[0] : defaultValue;
}

/**
 * Transforms a House object from the database to CardHouseType for display
 * Handles all type conversions and null/undefined values safely
 */
export function transformHouseToCardHouse(house: House): CardHouseType {
  return {
    id: String(house.id), // Convert number to string for CardHouseType
    image: getFirstImage(house.images),
    title: normalizeString(house.title),
    price: normalizeNumber(house.price),
    address: normalizeString(house.address),
    created_at: normalizeTimestamp(house.created_at),
    bedrooms: normalizeNumber(house.number_of_room),
    floor: normalizeNumber(house.floor_location),
    square_meters: normalizeNumber(house.gross_m2),
  };
}

