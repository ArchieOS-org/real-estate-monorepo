/**
 * Centralized house data validation and sanitization
 * Validates and transforms house data from database to display format
 */

import { House } from '@monorepo/database';
import { CardHouseType } from '@customTypes/CardHouseType';
import { isValidHouse, hasImages } from './typeGuards';
import { transformHouseToCardHouse } from './dataTransformers';

/**
 * Validates and filters an array of house data
 * Returns only valid house objects that pass all validation checks
 */
export function validateHouseData(data: unknown[]): House[] {
  if (!Array.isArray(data)) {
    console.warn('validateHouseData: Expected array, got', typeof data);
    return [];
  }

  return data.filter((item): item is House => {
    if (!isValidHouse(item)) {
      console.warn('validateHouseData: Invalid house object', item);
      return false;
    }
    return true;
  });
}

/**
 * Sanitizes a single house object for display
 * Validates the house and transforms it to CardHouseType
 * Returns a safe, display-ready object with all defaults applied
 */
export function sanitizeHouseForDisplay(house: House | null | undefined): CardHouseType | null {
  if (!house || !isValidHouse(house)) {
    return null;
  }

  try {
    return transformHouseToCardHouse(house);
  } catch (error) {
    console.error('Error sanitizing house for display:', error, house);
    return null;
  }
}

/**
 * Validates and transforms an array of houses for display
 * Filters out invalid houses and transforms valid ones to CardHouseType
 */
export function sanitizeHousesForDisplay(houses: unknown[]): CardHouseType[] {
  const validHouses = validateHouseData(houses);
  
  return validHouses
    .map(house => sanitizeHouseForDisplay(house))
    .filter((house): house is CardHouseType => house !== null);
}

/**
 * Validates that a house has images before displaying
 * Useful for filtering houses that should be displayed with images
 */
export function validateHouseWithImages(house: House): boolean {
  return isValidHouse(house) && hasImages(house);
}

/**
 * Filters and validates houses that have images
 */
export function filterHousesWithImages(houses: unknown[]): House[] {
  const validHouses = validateHouseData(houses);
  return validHouses.filter(validateHouseWithImages);
}

