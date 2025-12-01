// Database query functions
import { supabase } from '../index'
import { House } from '../types'

export const getHouses = async (): Promise<House[]> => {
  const { data, error } = await supabase
    .from('houses')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data || []
}

export const getHouseById = async (id: number | string): Promise<House | null> => {
  const { data, error } = await supabase
    .from('houses')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export const searchHouses = async (filters: {
  minPrice?: number
  maxPrice?: number
  location?: string
  bedrooms?: number
}): Promise<House[]> => {
  let query = supabase.from('houses').select('*')

  if (filters.minPrice) {
    query = query.gte('price', filters.minPrice)
  }

  if (filters.maxPrice) {
    query = query.lte('price', filters.maxPrice)
  }

  if (filters.location) {
    // Use address field instead of location (matches schema)
    query = query.ilike('address', `%${filters.location}%`)
  }

  if (filters.bedrooms) {
    // Use number_of_room field (matches schema)
    query = query.eq('number_of_room', filters.bedrooms)
  }

  const { data, error } = await query.order('created_at', { ascending: false })

  if (error) throw error
  return data || []
}

