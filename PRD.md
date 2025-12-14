# Planning Guide

An interactive supply chain mapping platform that visualizes Agrion's biomass feedstock infrastructure across regions, demonstrating the reliability advantage of biomass energy through comprehensive data on seasonal availability, transportation networks, and facility redundancy.

**Experience Qualities**:
1. **Informative** - Clear visual presentation of complex supply chain data that educates users about biomass energy infrastructure and reliability
2. **Interactive** - Responsive map interface with intuitive controls allowing users to explore different data layers and drill into facility details
3. **Professional** - Polished, technical aesthetic that conveys expertise and builds confidence in biomass energy systems

**Complexity Level**: Light Application (multiple features with basic state)
This app features an interactive map with multiple data layers, filtering controls, and detail panels, but maintains a focused single-view interface centered on the map visualization.

## Essential Features

**Interactive Regional Map**
- Functionality: Display a zoomable, pannable map showing Agrion facilities, feedstock sources, and transportation routes across multiple regions
- Purpose: Provide spatial context for understanding the geographic distribution and connectivity of the biomass supply chain
- Trigger: Application loads with map centered on primary operational region
- Progression: User sees map → zooms/pans to explore regions → clicks markers for details → views facility information
- Success criteria: Map loads smoothly, markers are clearly visible, facility locations accurately represent real geographic data patterns

**Seasonal Availability Toggle**
- Functionality: Filter/highlight feedstock sources based on seasonal availability patterns (spring, summer, fall, winter)
- Purpose: Demonstrate year-round reliability through diverse feedstock timing and storage strategies
- Trigger: User selects season from toggle control in the sidebar
- Progression: User clicks season toggle → map updates visual indicators → feedstock markers change color/visibility → transportation routes adjust
- Success criteria: Instant visual feedback, clear differentiation between seasons, maintains map position during transitions

**Data Layer Controls**
- Functionality: Toggle visibility of feedstock sources, facilities, transportation routes, and storage locations independently
- Purpose: Allow users to focus on specific aspects of the supply chain without overwhelming the interface
- Trigger: User clicks layer toggle switches in control panel
- Progression: User toggles layer switch → corresponding markers/lines appear or fade → legend updates → other layers remain unchanged
- Progression Success criteria: Smooth animations, immediate response, clear visual hierarchy when multiple layers are active

**Facility Detail Panel**
- Functionality: Display comprehensive metrics for selected facility including capacity, utilization, redundancy score, and connected feedstock sources
- Purpose: Provide quantitative evidence of reliability through facility-level operational data
- Trigger: User clicks on facility marker on map
- Progression: User clicks facility → panel slides in from right → displays facility name and metrics → shows connected routes highlighted on map → user can close panel or select another facility
- Success criteria: Panel loads instantly, metrics are clearly formatted, related map elements are visually emphasized

**Capacity Factor Visualization**
- Functionality: Display aggregate capacity factor across all facilities with comparison to solar and wind benchmarks
- Purpose: Quantify biomass reliability advantage mentioned in the content (80% vs 25-35%)
- Trigger: Always visible in header/summary section
- Progression: User views overall capacity metrics → compares to renewable benchmarks → gains context for individual facility performance
- Success criteria: Clear numerical comparison, visual representation (progress bars or gauge), prominent positioning

## Edge Case Handling

- **No Facilities in Viewport**: Display gentle prompt to zoom out or pan to areas with active facilities
- **Slow Map Loading**: Show loading skeleton for map container with progress indicator during tile fetch
- **Overlapping Markers**: Implement marker clustering at certain zoom levels to prevent visual clutter
- **Missing Facility Data**: Display "Data unavailable" in detail panel with contact link rather than showing blank fields
- **Mobile Small Screen**: Collapse control panel into expandable drawer, make detail panel full-screen overlay
- **No JavaScript Map Library**: Graceful fallback message explaining map requires modern browser

## Design Direction

The design should evoke confidence, precision, and technological sophistication. Think energy infrastructure command center meets data visualization platform - clean, technical, information-dense but never cluttered. The interface should feel like a professional tool used by energy analysts and grid operators, with an emphasis on clarity and data integrity.

## Color Selection

Industrial energy infrastructure palette with strong blues and warm earth tones representing biomass feedstock materials.

- **Primary Color**: Deep Industrial Blue (oklch(0.35 0.08 250)) - Represents energy infrastructure, reliability, and professionalism
- **Secondary Colors**: 
  - Warm Amber (oklch(0.70 0.15 70)) for feedstock sources - evokes organic materials and agriculture
  - Forest Green (oklch(0.45 0.12 150)) for active/available status - represents growth and sustainability
- **Accent Color**: Vibrant Cyan (oklch(0.65 0.15 210)) for interactive elements and highlights - draws attention to actionable items and selected states
- **Foreground/Background Pairings**: 
  - Primary Blue background (oklch(0.35 0.08 250)): White text (oklch(0.98 0 0)) - Ratio 8.9:1 ✓
  - Amber accent (oklch(0.70 0.15 70)): Dark text (oklch(0.20 0 0)) - Ratio 7.2:1 ✓
  - Main background (oklch(0.96 0.01 250)): Primary text (oklch(0.20 0.02 250)) - Ratio 12.1:1 ✓

## Font Selection

Typography should convey technical precision while maintaining excellent readability for data-heavy interfaces. Use IBM Plex Sans for its engineering heritage and exceptional screen legibility, paired with JetBrains Mono for numerical data and metrics.

- **Typographic Hierarchy**:
  - H1 (Page Title): IBM Plex Sans SemiBold / 32px / tight tracking (-0.02em)
  - H2 (Section Headers): IBM Plex Sans Medium / 20px / normal tracking
  - H3 (Facility Names): IBM Plex Sans Medium / 16px / normal tracking
  - Body Text: IBM Plex Sans Regular / 14px / relaxed line-height (1.6)
  - Data/Metrics: JetBrains Mono Medium / 16-20px / tabular figures
  - Labels/Captions: IBM Plex Sans Regular / 12px / uppercase / wide tracking (0.05em)

## Animations

Animations should reinforce the sense of a live, operational system while maintaining professional restraint. Focus on data transitions and spatial relationships.

- **Map Interactions**: Smooth easing (300ms) for pan/zoom with slight deceleration curve
- **Layer Toggles**: Fade in/out (250ms) for markers and routes with staggered timing for visual interest
- **Detail Panel**: Slide transition (350ms) with subtle elastic easing on open, linear on close
- **Facility Selection**: Pulse animation (single cycle, 400ms) on marker when clicked, with connected routes animating in sequence
- **Data Updates**: Count-up animation for capacity metrics (800ms) when facility is selected
- **Hover States**: Instant color shift (100ms) with subtle scale increase (1.05x) for markers

## Component Selection

- **Components**:
  - Card: Facility detail panel and control sidebar with subtle shadow for depth
  - Switch: Layer visibility toggles with clear on/off states
  - Tabs: Season selection (Spring/Summer/Fall/Winter) with active indicator
  - Badge: Capacity status indicators (High/Medium/Low) with semantic colors
  - Separator: Dividing sections in sidebar and detail panel
  - Tooltip: Hover information on map markers before click
  - ScrollArea: For facility detail panel when content exceeds viewport height
  
- **Customizations**:
  - Custom map container component wrapping Leaflet with controlled size and z-index management
  - Metric display cards with icon, value, and label in vertical stack
  - Legend component showing marker types and route line styles
  - Custom marker icons using Phosphor icons embedded in map markers
  
- **States**:
  - Map markers: Default (muted), Hover (brightened + scale), Selected (accent color + pulse), Disabled (grayscale + reduced opacity)
  - Toggle switches: Off (muted background), On (primary color), Disabled (gray)
  - Detail panel: Closed (off-canvas), Opening (sliding transition), Open (full visibility), Closing (fade + slide)
  - Layer controls: Active (primary color text), Inactive (muted text), Hover (subtle background)
  
- **Icon Selection**:
  - Factory (Phosphor) for biomass facilities
  - MapPin (Phosphor) for feedstock source locations
  - Truck (Phosphor) for transportation/logistics
  - Warehouse (Phosphor) for storage facilities
  - Lightning (Phosphor) for capacity/energy metrics
  - TreeEvergreen (Phosphor) for biomass/organic materials
  - ArrowsClockwise (Phosphor) for redundancy/reliability
  - CaretRight/CaretLeft (Phosphor) for panel expand/collapse
  
- **Spacing**:
  - Page padding: p-6 (24px) on desktop, p-4 (16px) on mobile
  - Card internal padding: p-6 for detail panel, p-4 for sidebar controls
  - Section gaps: gap-6 between major sections, gap-3 for related controls
  - Metric displays: gap-2 between icon and value, gap-1 between value and label
  - Button padding: px-4 py-2 for standard buttons, p-2 for icon buttons
  
- **Mobile**:
  - Control sidebar becomes bottom drawer (40% height) with drag handle
  - Detail panel becomes full-screen overlay with close button in header
  - Map fills remaining viewport height (60% when drawer closed, more when collapsed)
  - Season tabs scroll horizontally with snap-scroll behavior
  - Metric cards stack vertically instead of grid layout
  - Reduce map controls size and move to top-right corner
  - Touch-optimized marker sizes (minimum 44px touch target)
