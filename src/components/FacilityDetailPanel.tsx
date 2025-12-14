import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Facility } from '@/lib/types'
import { X, Lightning, ArrowsClockwise, TreeEvergreen, Factory, MapPin, Warehouse } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface FacilityDetailPanelProps {
  facility: Facility
  onClose: () => void
}

const getIconForType = (type: string) => {
  switch (type) {
    case 'biomass_facility':
      return <Factory size={24} weight="fill" />
    case 'storage':
      return <Warehouse size={24} weight="fill" />
    case 'feedstock_source':
      return <MapPin size={24} weight="fill" />
    default:
      return <Factory size={24} weight="fill" />
  }
}

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'biomass_facility':
      return 'Biomass Facility'
    case 'storage':
      return 'Storage Location'
    case 'feedstock_source':
      return 'Feedstock Source'
    default:
      return type
  }
}

const getCapacityBadge = (rate: number) => {
  if (rate >= 80) return { label: 'High', variant: 'default' as const, color: 'bg-success text-success-foreground' }
  if (rate >= 65) return { label: 'Medium', variant: 'secondary' as const, color: 'bg-secondary text-secondary-foreground' }
  return { label: 'Low', variant: 'outline' as const, color: 'bg-muted text-muted-foreground' }
}

export function FacilityDetailPanel({ facility, onClose }: FacilityDetailPanelProps) {
  const capacityBadge = getCapacityBadge(facility.utilizationRate)

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="absolute right-0 top-0 h-full w-full md:w-96 z-[1000]"
    >
      <Card className="h-full flex flex-col shadow-2xl">
        <div className="p-6 flex items-start justify-between border-b">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-primary text-primary-foreground flex-shrink-0">
              {getIconForType(facility.type)}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold mb-1 break-words">{facility.name}</h2>
              <p className="text-sm text-muted-foreground">{getTypeLabel(facility.type)}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors flex-shrink-0 ml-2"
            aria-label="Close panel"
          >
            <X size={20} />
          </button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6 flex flex-col gap-6">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
                Performance Metrics
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Lightning size={20} className="text-primary" weight="fill" />
                    <span className="text-sm text-muted-foreground">Capacity</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-mono font-medium">{facility.capacity}</span>
                    <span className="text-sm text-muted-foreground">MW</span>
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TreeEvergreen size={20} className="text-secondary" weight="fill" />
                      <span className="text-sm text-muted-foreground">Utilization Rate</span>
                    </div>
                    <Badge className={capacityBadge.color}>{capacityBadge.label}</Badge>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-mono font-medium">{facility.utilizationRate}</span>
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${facility.utilizationRate}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: 'oklch(0.45 0.12 150)' }}
                    />
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <ArrowsClockwise size={20} className="text-accent" weight="fill" />
                    <span className="text-sm text-muted-foreground">Redundancy Score</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-mono font-medium">{facility.redundancyScore}</span>
                    <span className="text-sm text-muted-foreground">/ 100</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${facility.redundancyScore}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                      className="h-full bg-accent rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
                Seasonal Availability
              </h3>
              <div className="flex flex-wrap gap-2">
                {(['spring', 'summer', 'fall', 'winter'] as const).map(season => {
                  const isAvailable = facility.seasons.includes(season)
                  return (
                    <Badge
                      key={season}
                      variant={isAvailable ? 'default' : 'outline'}
                      className={isAvailable ? 'bg-success text-success-foreground' : ''}
                    >
                      {season.charAt(0).toUpperCase() + season.slice(1)}
                    </Badge>
                  )
                })}
              </div>
            </div>

            {facility.connectedTo.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
                    Network Connections
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Connected to <span className="font-medium text-foreground">{facility.connectedTo.length}</span> facilities in the supply chain network.
                  </p>
                </div>
              </>
            )}

            <Separator />

            <div className="bg-muted/50 rounded-lg p-4">
              <h3 className="text-sm font-medium mb-2">Location</h3>
              <p className="text-xs text-muted-foreground font-mono">
                {facility.lat.toFixed(4)}°N, {Math.abs(facility.lng).toFixed(4)}°W
              </p>
            </div>
          </div>
        </ScrollArea>
      </Card>
    </motion.div>
  )
}
