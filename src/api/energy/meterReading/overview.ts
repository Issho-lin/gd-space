import { GET } from '@/utils/request'

export type ReqEnergyMeterNumber = {
  projectId: number
  yearMonthStr?: string
  yearStr?: string
}

export type ResEnergyMeterNumber = {
  totalMeterNumber: number
  electricMeterNumber: number
  waterMeterNumber: number
  alarmMeterNumber: number
}

export const getEnergyMeterNumberApi = (params: ReqEnergyMeterNumber) => {
  return GET<ResEnergyMeterNumber>('/platform/energy/overview/getEnergyMeterNumber', params)
}

export type ResReadingPlan = {
  totalPlanNumber: number
  waterPlanNumber: number
  electricPlanNumber: number
  gasPlanNumber: number
}
export const getReadingPlanApi = (params: ReqEnergyMeterNumber) => {
  return GET<ResReadingPlan>('/platform/energy/overview/getReadingPlan', params)
}

export type ResEnergyMeterTaskRate = {
  waterMeterTaskRate: string
  electricMeterTaskRate: string
  gasMeterTaskRate: string
}
export const getEnergyMeterTaskRateApi = (params: ReqEnergyMeterNumber) => {
  return GET<ResEnergyMeterTaskRate>('/platform/energy/overview/getEnergyMeterTaskRate', params)
}

export type ResMeterReadingRecord = {
  totalRecordNumber: number
  waitAuditRecordNumber: number
  passRecordNumber: number
  rejectRecordNumber: number
  waitSubmitRecordNumber: number
}
export const getMeterReadingRecordApi = (params: { type: string } & ReqEnergyMeterNumber) => {
  return GET<ResMeterReadingRecord>('/platform/energy/overview/getMeterReadingRecord', params)
}

export type ResEnergyMeterTaskOverdue = {
  unfinishedTotal: number
  overdueUnfinishedTotal: number
  normalUnfinishedTotal: number
  finishedTotal: number
  overdueFinishedTotal: number
  timelyFinishedTotal: number
}
export const getEnergyMeterTaskOverdueApi = (params: { type: string } & ReqEnergyMeterNumber) => {
  return GET<ResEnergyMeterTaskOverdue>(
    '/platform/energy/overview/getEnergyMeterTaskOverdue',
    params,
  )
}
