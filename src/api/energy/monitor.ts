import { GET } from '@/utils/request'

export type ReqEnergyMonitorPages = PageType & {
  deviceType?: string
  projectId: number
  seachKey?: string
  deviceStatus?: number
  areaCode?: string
  buildingId?: number
  floorId?: number
}

export type ResEnergyMonitorPages = {
  deviceName: string
  deviceId: string
  deviceCode: string
  position: string
  deviceStatus: string
  degrees: string
  meterReadingTime: number
  meterReadingType: number
  id: number
  productCode: string
  typeCode: string
}

export const getEnergyMonitorPagesApi = (params: ReqEnergyMonitorPages) => {
  return GET<{
    total: number
    data: ResEnergyMonitorPages[]
  }>('/platform/energy/statistics/page', params)
}
