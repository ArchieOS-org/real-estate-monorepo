/**
 * Router helper utilities for safe Next.js router access
 * Prevents runtime errors when accessing router properties
 */

import { NextRouter } from 'next/router';
import { isValidRouter } from './typeGuards';

/**
 * Safely gets the router path, returns empty string if invalid
 */
export function safeRouterPath(router: NextRouter | any): string {
  if (!isValidRouter(router)) {
    return '';
  }
  return typeof router.asPath === 'string' ? router.asPath : '';
}

/**
 * Safely extracts hash from a path string
 * Returns null if no hash found or path is invalid
 */
export function extractHashFromPath(path: string): string | null {
  if (!path || typeof path !== 'string') {
    return null;
  }

  const hashIndex = path.indexOf('#');
  if (hashIndex === -1) {
    return null;
  }

  const hash = path.substring(hashIndex + 1);
  return hash.length > 0 ? hash : null;
}

/**
 * Checks if router path contains a specific string
 */
export function routerPathIncludes(router: NextRouter | any, searchString: string): boolean {
  const path = safeRouterPath(router);
  return path.includes(searchString);
}

/**
 * Safely navigates using router.push with error handling
 */
export function safeRouterPush(router: NextRouter | any, url: string): void {
  if (!router || typeof router.push !== 'function') {
    console.warn('Router.push is not available');
    return;
  }
  
  try {
    router.push(url);
  } catch (error) {
    console.error('Error navigating:', error);
  }
}

