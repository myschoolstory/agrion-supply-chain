export type Season = 'spring' | 'summer' | 'fall' | 'winter'

export type FacilityType = 'biomass_facility' | 'feedstock_source' | 'storage' | 'distribution'

export interface Facility {
  id: string
  name: string
  type: FacilityType
  lat: number
  lng: number
  capacity: number
  utilizationRate: number
  redundancyScore: number
  seasons: Season[]
  connectedTo: string[]
}

export interface TransportRoute {
  id: string
  from: string
  to: string
  distance: number
  active: boolean
}

export interface LayerVisibility {
  feedstockSources: boolean
  facilities: boolean
  transportRoutes: boolean
  storageLocations: boolean
}
