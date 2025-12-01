/**
 * Type guard utilities for runtime type checking
 * Prevents runtime errors by validating data before use
 */

import { House } from '@monorepo/database';
import { NextRouter } from 'next/router';

/**
 * Validates if a value is a valid array
 */
export function isValidArray<T>(value: unknown): value is T[] {
  return Array.isArray(value);
}

/**
 * Validates if a value is a valid string
 */
export function isValidString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

/**
 * Validates if a value is a valid number
 */
export function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

/**
 * Validates if a value is a valid non-empty string array
 */
export function isValidStringArray(value: unknown): value is string[] {
  return isValidArray<string>(value) && value.length > 0 && value.every(isValidString);
}

/**
 * Checks if a house object has valid images array
 */
export function hasImages(house: any): boolean {
  return house && isValidStringArray(house.images);
}

/**
 * Validates if an object is a valid House structure
 */
export function isValidHouse(house: any): house is House {
  if (!house || typeof house !== 'object') {
    return false;
  }

  // Check required fields exist (even if null)
  const hasRequiredFields = 
    'id' in house &&
    'title' in house &&
    'price' in house &&
    'address' in house &&
    'created_at' in house;

  if (!hasRequiredFields) {
    return false;
  }

  // Validate id is a number
  if (!isValidNumber(house.id)) {
    return false;
  }

  // Validate images is an array (can be empty or null)
  if (house.images !== null && house.images !== undefined && !isValidArray(house.images)) {
    return false;
  }

  return true;
}

/**
 * Validates if router object has valid asPath property
 */
export function isValidRouter(router: any): router is NextRouter {
  if (!router || typeof router !== 'object') {
    return false;
  }

  // Check if asPath exists and is a string
  return 'asPath' in router && (typeof router.asPath === 'string' || router.asPath === undefined);
}

/**
 * Validates if a value is a valid timestamp (string or number)
 */
export function isValidTimestamp(value: unknown): value is string | number {
  if (typeof value === 'number') {
    return value > 0 && isFinite(value);
  }
  if (typeof value === 'string') {
    // Check if it's a valid ISO string or numeric string
    return !isNaN(Date.parse(value)) || !isNaN(Number(value));
  }
  return false;
}

/**
 * Type guard for checking if value is not null or undefined
 */
export function isNotNullOrUndefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

