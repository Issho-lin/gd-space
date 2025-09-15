import { GET } from '@/utils/request'

export type ReqEnergyConsumptionReport = {
  modelId: number
  subItemId?: number
  startTime: number
  endTime: number
}

export type ResEnergyConsumptionReport = {
  dateNum: number
  basicUnitKwh: string
  fullDateTime: string
  monthTime: string
  dateTime: string
  hourTime: string
  usedDegrees: string
  cost: string
  subItemName: string
  subItemId: string
  startTime: string
  endTime: string
}

export const getEnergyConsumptionReportApi = (params: ReqEnergyConsumptionReport) => {
  return GET<ResEnergyConsumptionReport[]>(
    '/platform/energy/statistics/getEnergyConsumptionReport',
    params,
  )
}

export type ReqExportEnergyExceptionWorkOrder = {
  projectId: number
  startTime?: string
  endTime?: string
  subTab: string
  subType?: string
  typeCode: string
}
export const exportEnergyExceptionWorkOrderApi = (params: ReqExportEnergyExceptionWorkOrder) => {
  return GET('/facility/workOrderReport/exportEnergyScene', params, 'blob')
}
