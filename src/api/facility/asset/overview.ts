import { GET } from '@/utils/request'

/** 设备台账统计 */
export type DeviceLedgerStatistics = {
  projectId: number
}

export type ResDeviceLedgerStatistics = {
  total: number
  statisticsVOList: {
    sum: number
    assetStatus: string
    assetStatusRate: string
  }[]
}

export const fetchDeviceLedgerStatisticsApi = (params: DeviceLedgerStatistics) => {
  return GET<ResDeviceLedgerStatistics>(
    '/facility/assetDeviceLedgerStatistics/getDeviceLedgerStatistics',
    params,
  )
}

/** 资产总览饼图和统计 */
export type Overview = {
  projectId: number
  startDate?: string
  endDate?: string
  monthDate?: string
  yearDate?: string
  type: number //1，周：2，月：3，年：4
}

export const fetchAssetOverviewApi = (params: Overview) => {
  return GET('/facility/assetDeviceLedgerStatistics/getAssetOverview', params)
}

/** 维修占比 */
export const fetchMaintenanceRateApi = (params: Overview) => {
  return GET('/facility/assetDeviceLedgerStatistics/getMaintenanceRate', params)
}
