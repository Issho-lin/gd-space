import { POST } from '@/utils/request'

export type ReqEnergyTrend = {
  energyTypeId: number
  deviceModelSubId: number
  timeDimension: string
  timeSlot: string
}

export type ResEnergyTrend = {
  energyTypeName: string
  modelName: string
  modelSubItemName: string
  lastEnergy: number
  currEnergy: number
  trendTime: string
}

export const getEnergyTrendApi = (params: ReqEnergyTrend) => {
  return POST<ResEnergyTrend[]>('/platform/energy/trend/table', params)
}
