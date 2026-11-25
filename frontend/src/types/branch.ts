export interface Coordinates {
  latitude: number
  longitude: number
}

export interface Branch {
  id: string
  name: string
  brand: string
  category?: string
  location: Coordinates
  address?: string
}
