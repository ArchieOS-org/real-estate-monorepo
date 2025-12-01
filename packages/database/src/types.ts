// Database types for Supabase
// Matches the schema from apps/web/db/houses.sql

/**
 * House interface matching the Supabase houses table schema
 * All fields except id and created_at are nullable to match database constraints
 */
export interface House {
  /** Primary key - auto-generated bigint */
  id: number
  
  /** Property title/name */
  title: string | null
  
  /** Property price in local currency */
  price: number | null // double precision
  
  /** Type of housing (apartment, villa, etc.) */
  housing: string | null
  
  /** Sale type: "forSale" or "forRental" */
  sale: string | null
  
  /** Detailed property description */
  explanation: string | null
  
  /** Number of bedrooms */
  number_of_room: number | null // bigint
  
  /** Gross square meters */
  gross_m2: number | null // bigint
  
  /** Net square meters */
  net_m2: number | null // bigint
  
  /** Type of heating/warming system */
  warming_type: string | null
  
  /** Building age in years */
  building_age: number | null // bigint
  
  /** Floor number/location */
  floor_location: number | null // bigint
  
  /** Whether loan is available */
  avaliable_for_loan: string | null
  
  /** Creation timestamp - ISO 8601 string from database */
  created_at: string // timestamp with time zone (ISO string)
  
  /** Furnishing status */
  furnished: string | null
  
  /** Property status */
  status: string | null
  
  /** Monthly dues/fees */
  dues: number | null // double precision
  
  /** Swap availability */
  swap: string | null
  
  /** Property front direction */
  front: string | null
  
  /** Rental income if applicable */
  rental_income: number | null // double precision
  
  /** Property address */
  address: string | null
  
  /** Array of image URLs - can be empty array or null */
  images: string[] | null // TEXT[]
  
  /** External property features */
  external_features: string[] | null // TEXT[]
  
  /** Interior property features */
  interior_features: string[] | null // TEXT[]
  
  /** Contact email */
  email: string | null
  
  /** Contact name - quoted "name" in SQL */
  name: string | null
  
  /** Primary mobile number */
  mobile_number: string | null
  
  /** Secondary mobile number */
  mobile_number_2: string | null
  
  /** Telephone number */
  telephone: string | null
  
  /** Geographic coordinates as JSON object with lat/lng */
  latlng: Record<string, any> | null // json
  
  /** Owner photo URL */
  photo_url: string | null
  
  /** User ID of the property owner (UUID) */
  user_id: string | null // uuid
}

/**
 * User interface for authentication
 * Matches Supabase auth.users structure
 */
export interface User {
  /** User UUID from auth.users */
  id: string // uuid from auth.users
  
  /** User email address */
  email: string | null
  
  /** User display name */
  name?: string
  
  /** User avatar/profile image URL */
  avatar?: string
  
  /** Account creation timestamp */
  createdAt: string
}

// Note: Type guards are available in apps/web/app/utils/typeGuards.ts
// Import them directly from there when needed in the web app

