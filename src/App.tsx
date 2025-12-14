import { useState } from 'react'
import { SupplyChainMap } from '@/components/SupplyChainMap'
import { ControlSidebar } from '@/components/ControlSidebar'
import { FacilityDetailPanel } from '@/components/FacilityDetailPanel'
import { CapacityHeader } from '@/components/CapacityHeader'
import { facilities, transportRoutes } from '@/lib/data'
import { Season, LayerVisibility } from '@/lib/types'
import { AnimatePresence } from 'framer-motion'
import { useIsMobile } from '@/hooks/use-mobile'

function App() {
  const [selectedSeason, setSelectedSeason] = useState<Season | null>(null)
  const [selectedFacilityId, setSelectedFacilityId] = useState<string | null>(null)
  const [layerVisibility, setLayerVisibility] = useState<LayerVisibility>({
    feedstockSources: true,
    facilities: true,
    transportRoutes: true,
    storageLocations: true
  })

  const isMobile = useIsMobile()

  const handleLayerVisibilityChange = (layer: keyof LayerVisibility, visible: boolean) => {
    setLayerVisibility(prev => ({ ...prev, [layer]: visible }))
  }

  const selectedFacility = facilities.find(f => f.id === selectedFacilityId)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 md:p-6 flex flex-col gap-4 md:gap-6">
        <CapacityHeader />

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4 md:gap-6 h-[calc(100vh-280px)] min-h-[600px]">
          <div className={`${isMobile ? 'order-2' : 'order-1'}`}>
            <ControlSidebar
              selectedSeason={selectedSeason}
              onSeasonChange={setSelectedSeason}
              layerVisibility={layerVisibility}
              onLayerVisibilityChange={handleLayerVisibilityChange}
            />
          </div>

          <div className={`relative ${isMobile ? 'order-1' : 'order-2'}`}>
            <SupplyChainMap
              facilities={facilities}
              routes={transportRoutes}
              selectedSeason={selectedSeason}
              layerVisibility={layerVisibility}
              selectedFacilityId={selectedFacilityId}
              onFacilitySelect={setSelectedFacilityId}
            />

            <AnimatePresence>
              {selectedFacility && (
                <FacilityDetailPanel
                  facility={selectedFacility}
                  onClose={() => setSelectedFacilityId(null)}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App