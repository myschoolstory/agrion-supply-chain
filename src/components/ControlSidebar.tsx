import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Season, LayerVisibility } from '@/lib/types'
import { MapPin, Factory, Warehouse, Truck } from '@phosphor-icons/react'

interface ControlSidebarProps {
  selectedSeason: Season | null
  onSeasonChange: (season: Season | null) => void
  layerVisibility: LayerVisibility
  onLayerVisibilityChange: (layer: keyof LayerVisibility, visible: boolean) => void
}

export function ControlSidebar({
  selectedSeason,
  onSeasonChange,
  layerVisibility,
  onLayerVisibilityChange
}: ControlSidebarProps) {
  return (
    <Card className="p-6 h-full flex flex-col gap-6 overflow-y-auto">
      <div>
        <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
          Seasonal Availability
        </h3>
        <Tabs 
          value={selectedSeason || 'all'} 
          onValueChange={(value) => onSeasonChange(value === 'all' ? null : value as Season)}
        >
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
            <TabsTrigger value="spring" className="text-xs">Spring</TabsTrigger>
            <TabsTrigger value="summer" className="text-xs">Summer</TabsTrigger>
            <TabsTrigger value="fall" className="text-xs">Fall</TabsTrigger>
            <TabsTrigger value="winter" className="text-xs">Winter</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
          Map Layers
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'oklch(0.70 0.15 70)' }}>
                <MapPin size={18} weight="fill" color="white" />
              </div>
              <Label htmlFor="feedstock-toggle" className="cursor-pointer">
                Feedstock Sources
              </Label>
            </div>
            <Switch
              id="feedstock-toggle"
              checked={layerVisibility.feedstockSources}
              onCheckedChange={(checked) => onLayerVisibilityChange('feedstockSources', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'oklch(0.35 0.08 250)' }}>
                <Factory size={18} weight="fill" color="white" />
              </div>
              <Label htmlFor="facilities-toggle" className="cursor-pointer">
                Biomass Facilities
              </Label>
            </div>
            <Switch
              id="facilities-toggle"
              checked={layerVisibility.facilities}
              onCheckedChange={(checked) => onLayerVisibilityChange('facilities', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'oklch(0.50 0.02 250)' }}>
                <Warehouse size={18} weight="fill" color="white" />
              </div>
              <Label htmlFor="storage-toggle" className="cursor-pointer">
                Storage Locations
              </Label>
            </div>
            <Switch
              id="storage-toggle"
              checked={layerVisibility.storageLocations}
              onCheckedChange={(checked) => onLayerVisibilityChange('storageLocations', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-muted">
                <Truck size={18} weight="fill" className="text-muted-foreground" />
              </div>
              <Label htmlFor="routes-toggle" className="cursor-pointer">
                Transport Routes
              </Label>
            </div>
            <Switch
              id="routes-toggle"
              checked={layerVisibility.transportRoutes}
              onCheckedChange={(checked) => onLayerVisibilityChange('transportRoutes', checked)}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
          Legend
        </h3>
        <div className="flex flex-col gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'oklch(0.65 0.15 210)' }} />
            <span className="text-muted-foreground">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'oklch(0.45 0.12 150)' }} />
            <span className="text-muted-foreground">Connected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-1" style={{ backgroundColor: 'oklch(0.50 0.02 250)', opacity: 0.4 }} />
            <span className="text-muted-foreground">Transport Route</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
