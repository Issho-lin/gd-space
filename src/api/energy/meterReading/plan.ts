import { GET, POST } from '@/utils/request'

export type ReqMeterReadingPlanPage = PageType & {
  planName?: string
  effectiveCycle?: string
  meterType?: string
}

export type ResMeterReadingPlanPages = {
  id: number
  projectId: number
  planName: string
  meterType: string
  enable: boolean
  currentReadingRequired: boolean
  previousReadingRequired: boolean
  dosageRequired: boolean
  meterReadingTimeRequired: boolean
  meterIds: string
  meterNameList: string
  effectiveCycle: string
  executeCycle: string
  cycleDimension: string
  executeTime: string
  expirationReminderTime: string
  planStatus: string
}

export const getMeterReadingPlanPagesApi = (params: ReqMeterReadingPlanPage) => {
  return GET<{ total: number; records: ResMeterReadingPlanPages[] }>(
    '/platform/energy/meterReading/findPlanPage',
    params,
  )
}

export type ReqSaveOrUpdatePlan = {
  id?: number
  projectId: number
  planName: string
  meterType: string
  enable: boolean
  currentReadingRequired: boolean
  previousReadingRequired: boolean
  dosageRequired: boolean
  meterReadingTimeRequired: boolean
  meterIds: string
  effectiveCycle: string
  executeCycle: string
  cycleDimension: string
  executeTime: string
  expirationReminderTime: string
}
export const saveOrUpdateReadingPlanApi = (params: ReqSaveOrUpdatePlan) => {
  return POST('/platform/energy/meterReading/saveOrUpdate', params)
}

export type ResMeterReadingPlanDetail = ResMeterReadingPlanPages & { meterNameList: string[] }
export const getMeterReadingPlanDetailApi = (params: { id: number }) => {
  return GET<ResMeterReadingPlanDetail>('/platform/energy/meterReading/detail', params)
}

export type ReqExportPlan = {
  planName?: string
  effectiveCycle?: string
  meterType?: string
}
export const exportMeterReadingPlanApi = (params: ReqExportPlan) => {
  return GET('/platform/energy/meterReading/exportPlan', params, 'blob')
}
