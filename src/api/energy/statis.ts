import { GET, POST } from '@/utils/request'

export type ReqEnergyConsumptionStatistics = {
  dateType: string
  dateTime: string
  timePeriod: string
  subItemId: number
}
export type ResEnergyConsumptionStatistics = {
  dateTime: string
  usedDegrees: string
  cost: string
}

export const getEnergyConsumptionStatisticsApi = (params: ReqEnergyConsumptionStatistics) => {
  return GET<ResEnergyConsumptionStatistics[]>(
    '/platform/energy/statistics/energyConsumptionStatistics',
    params,
  )
}

export const exportEnergyConsumptionStatisticsApi = (params: ReqEnergyConsumptionStatistics) => {
  return GET('/platform/energy/statistics/export', params, 'blob')
}

export type ResDataType = {
  code: string
  name: string
  unit: string
}
export const getElectricityDataTypeApi = () => {
  return GET<ResDataType[]>('/platform/energy/analysis/getDataType')
}

export const getWaterDataTypeApi = () => {
  return GET<ResDataType[]>('/platform/energy/analysis/getWaterModelDataType')
}

export const getEnergyModelDataTypeApi = (params: { businessCode: string }) => {
  return GET<ResDataType[]>('/platform/energy/analysis/getEnergyModelDataType', params)
}

export type ReqElectricityQuality = {
  productCode: string
  deviceCode: string
  deviceId: number
  deviceName: string
  timeDimension: string
  businessCode: string
  timePeriod: string
}
export type ResElectricityQuality = {
  deviceCode: string
  meterName: string
  timePeriod: string
  unit: string
  usedDegrees: string
  valueA: string
  valueB: string
  valueC: string
}
export const getElectricityQualityApi = (params: ReqElectricityQuality) => {
  return POST<ResElectricityQuality[]>('/platform/energy/analysis/getDeviceMonitorQuality', params)
}

export type ResWaterQuality = {
  deviceCode: string
  meterName: string
  timePeriod: string
  unit: string
  usedDegrees: string
  valueA: string
  valueB: string
  valueC: string
}
export const getWaterQualityApi = (params: ReqElectricityQuality) => {
  return POST<ResWaterQuality[]>('/platform/energy/analysis/getWaterDeviceMonitorQuality', params)
}

export const getEnergyTypeConfigApi = (params: { projectId: number; typeCode: string }) => {
  return GET('/platform/energy/analysis/getEnergyTypeConfig', params)
}

export type ReqTimeCompareAnalysis = {
  projectId: number
  typeCode: string
  typeId: number
  timePeriod: string
  dateType: string
}
export type ResTimeCompareAnalysis = {
  totalBill: string
  totalUsed: string
  peakPeriodTotalUsed: string
  peakPeriodTotalBill: string
  peakPeriodPrice: string
  regularPeriodTotalUsed: string
  regularPeriodTotalBill: string
  regularPeriodPrice: string
  valleyPeriodTotalUsed: string
  valleyPeriodTotalBill: string
  valleyPeriodPrice: string
  peakPeriodBillProportion: string
  regularPeriodBillProportion: string
  valleyPeriodBillProportion: string
  electricityAnalysisVOS: any[]
}
export const getTimeCompareAnalysisApi = (params: ReqTimeCompareAnalysis) => {
  return POST<ResTimeCompareAnalysis>(
    '/platform/energy/analysis/timeCompareAnalysis',
    params,
    undefined,
    { __NO_SURVEY__: true },
  )
}
