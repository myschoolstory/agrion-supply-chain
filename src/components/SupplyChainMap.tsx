import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { Facility, TransportRoute, Season, LayerVisibility } from '@/lib/types'
import { Factory, MapPin, Warehouse } from '@phosphor-icons/react'
import { renderToString } from 'react-dom/server'

interface SupplyChainMapProps {
  facilities: Facility[]
  routes: TransportRoute[]
  selectedSeason: Season | null
  layerVisibility: LayerVisibility
  selectedFacilityId: string | null
  onFacilitySelect: (facilityId: string) => void
}

const getIconForType = (type: string) => {
  switch (type) {
    case 'biomass_facility':
      return renderToString(<Factory size={24} weight="fill" color="#ffffff" />)
    case 'storage':
      return renderToString(<Warehouse size={24} weight="fill" color="#ffffff" />)
    case 'feedstock_source':
    default:
      return renderToString(<MapPin size={24} weight="fill" color="#ffffff" />)
  }
}

const getColorForType = (type: string, isSelected: boolean, isConnected: boolean) => {
  if (isSelected) return 'oklch(0.65 0.15 210)'
  if (isConnected) return 'oklch(0.45 0.12 150)'
  
  switch (type) {
    case 'biomass_facility':
      return 'oklch(0.35 0.08 250)'
    case 'storage':
      return 'oklch(0.50 0.02 250)'
    case 'feedstock_source':
      return 'oklch(0.70 0.15 70)'
    default:
      return 'oklch(0.50 0.02 250)'
  }
}

export function SupplyChainMap({
  facilities,
  routes,
  selectedSeason,
  layerVisibility,
  selectedFacilityId,
  onFacilitySelect
}: SupplyChainMapProps) {
  const mapRef = useRef<L.Map | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())
  const routesRef = useRef<Map<string, L.Polyline>>(new Map())

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    const map = L.map(mapContainerRef.current, {
      center: [39.8283, -98.5795],
      zoom: 5,
      zoomControl: true
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map)

    mapRef.current = map

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!mapRef.current) return

    markersRef.current.forEach(marker => marker.remove())
    markersRef.current.clear()

    const selectedFacility = facilities.find(f => f.id === selectedFacilityId)
    const connectedIds = selectedFacility?.connectedTo || []

    facilities.forEach(facility => {
      const shouldShow = 
        (facility.type === 'feedstock_source' && layerVisibility.feedstockSources) ||
        (facility.type === 'biomass_facility' && layerVisibility.facilities) ||
        (facility.type === 'storage' && layerVisibility.storageLocations)

      const matchesSeason = !selectedSeason || (facility.seasons as Season[]).includes(selectedSeason)

      if (!shouldShow || !matchesSeason) return

      const isSelected = facility.id === selectedFacilityId
      const isConnected = connectedIds.includes(facility.id) || 
                         (!!selectedFacility && facility.connectedTo.includes(selectedFacility.id))
      
      const color = getColorForType(facility.type, isSelected, isConnected)
      const iconSvg = getIconForType(facility.type)

      const icon = L.divIcon({
        html: `
          <div style="
            width: ${isSelected ? '48px' : '40px'};
            height: ${isSelected ? '48px' : '40px'};
            background-color: ${color};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
            cursor: pointer;
            ${isSelected ? 'animation: pulse 0.4s ease-out;' : ''}
          ">
            ${iconSvg}
          </div>
          <style>
            @keyframes pulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.15); }
            }
          </style>
        `,
        className: 'custom-marker',
        iconSize: [isSelected ? 48 : 40, isSelected ? 48 : 40],
        iconAnchor: [isSelected ? 24 : 20, isSelected ? 24 : 20]
      })

      const marker = L.marker([facility.lat, facility.lng], { icon })
        .addTo(mapRef.current!)
        .bindTooltip(facility.name, { direction: 'top', offset: [0, -20] })
        .on('click', () => onFacilitySelect(facility.id))

      markersRef.current.set(facility.id, marker)
    })
  }, [facilities, layerVisibility, selectedSeason, selectedFacilityId, onFacilitySelect])

  useEffect(() => {
    if (!mapRef.current) return

    routesRef.current.forEach(route => route.remove())
    routesRef.current.clear()

    if (!layerVisibility.transportRoutes) return

    const selectedFacility = facilities.find(f => f.id === selectedFacilityId)
    const connectedIds = selectedFacility?.connectedTo || []
    const reverseConnectedIds = facilities
      .filter(f => f.connectedTo.includes(selectedFacilityId || ''))
      .map(f => f.id)

    routes.forEach(route => {
      if (!route.active) return

      const fromFacility = facilities.find(f => f.id === route.from)
      const toFacility = facilities.find(f => f.id === route.to)

      if (!fromFacility || !toFacility) return

      const matchesSeason = !selectedSeason || 
        ((fromFacility.seasons as Season[]).includes(selectedSeason) && 
         (toFacility.seasons as Season[]).includes(selectedSeason))

      if (!matchesSeason) return

      const isHighlighted = !!selectedFacilityId && 
        (connectedIds.includes(route.from) || connectedIds.includes(route.to) ||
         reverseConnectedIds.includes(route.from) || reverseConnectedIds.includes(route.to))

      const polyline = L.polyline(
        [[fromFacility.lat, fromFacility.lng], [toFacility.lat, toFacility.lng]],
        {
          color: isHighlighted ? 'oklch(0.45 0.12 150)' : 'oklch(0.50 0.02 250)',
          weight: isHighlighted ? 3 : 2,
          opacity: isHighlighted ? 0.9 : 0.4,
          dashArray: '5, 10'
        }
      ).addTo(mapRef.current!)

      routesRef.current.set(route.id, polyline)
    })
  }, [routes, facilities, layerVisibility, selectedSeason, selectedFacilityId])

  return (
    <div 
      ref={mapContainerRef} 
      className="w-full h-full rounded-lg overflow-hidden shadow-lg"
      style={{ minHeight: '500px' }}
    />
  )
}
