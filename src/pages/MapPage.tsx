import { Card } from '../components/ui/Card'
import { GreenMap } from '../components/map/GreenMap'
import { MapFilters } from '../components/map/MapFilters'
import { SiteDetail, SiteList } from '../components/map/SiteDetail'
import type { GreenData } from '../hooks/useGreenData'

export function MapPage({ data }: { data: GreenData }) {
  return (
    <div className="grid h-[calc(100vh-8rem)] gap-4 p-6 lg:grid-cols-[1fr_320px]">
      <Card className="flex min-h-0 flex-1 flex-col overflow-hidden" title="Geospatial Explorer">
        <div className="min-h-[420px] flex-1">
          <GreenMap
            sites={data.filteredSites}
            selectedSite={data.selectedSite}
            onSelectSite={data.setSelectedSiteId}
          />
        </div>
      </Card>

      <div className="flex flex-col gap-4 overflow-hidden">
        <Card title="Filters" className="shrink-0">
          <MapFilters
            categoryFilter={data.categoryFilter}
            statusFilter={data.statusFilter}
            onCategoryChange={data.setCategoryFilter}
            onStatusChange={data.setStatusFilter}
          />
        </Card>
        <Card title="Site Detail" className="flex min-h-0 flex-1 flex-col overflow-hidden p-0">
          <SiteDetail site={data.selectedSite} />
          <SiteList
            sites={data.filteredSites}
            selectedId={data.selectedSiteId}
            onSelect={data.setSelectedSiteId}
          />
        </Card>
      </div>
    </div>
  )
}
