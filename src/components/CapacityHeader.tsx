import { Card } from '@/components/ui/card'
import { Lightning } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface CapacityMetric {
  label: string
  value: number
  color: string
  icon?: string
}

const metrics: CapacityMetric[] = [
  { label: 'Biomass', value: 82, color: 'oklch(0.35 0.08 250)' },
  { label: 'Wind', value: 35, color: 'oklch(0.65 0.15 210)' },
  { label: 'Solar', value: 25, color: 'oklch(0.70 0.15 70)' }
]

export function CapacityHeader() {
  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
            <Lightning size={24} weight="fill" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Capacity Factor Comparison</h1>
            <p className="text-sm text-muted-foreground">Average annual capacity factors across renewable energy sources</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {metrics.map((metric, index) => (
            <div key={metric.label} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  {metric.label}
                </span>
                <span className="text-2xl font-mono font-semibold">{metric.value}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 1, ease: 'easeOut', delay: index * 0.15 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: metric.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-muted/50 rounded-lg p-4 border border-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Biomass energy provides dispatchable baseload power</span> with capacity factors exceeding 80%, 
            significantly outperforming intermittent renewables while maintaining consistent output regardless of weather conditions.
          </p>
        </div>
      </div>
    </Card>
  )
}
