import { GET, POST } from '@/utils/request'

export type ResHoliday = {
  // id: number
  calendarTime: string
  /** 日期类型（0-工作日、1-周末、2-节假日） */
  dateType: number
}

export const getHolidayApi = (params: { date: string }) => {
  return GET<ResHoliday[]>('/platform/energy/holidayCalender/getHoliday', params)
}

export type ReqSaveHoliday = {
  calendarTime: string
  /** 日期类型（0-工作日、1-周末、2-节假日） */
  dateType: number
}
export const saveHolidayApi = (params: ReqSaveHoliday[]) => {
  return POST('/platform/energy/holidayCalender/saveHoliday', params)
}

export const syncHolidayApi = (params: { year: string }) => {
  return GET('/platform/energy/holidayCalender/syncHoliday', params)
}

export type ReqHolidayByTime = {
  startTime: string
  endTime: string
}
export const getHolidayByTimeApi = (params: ReqHolidayByTime) => {
  return GET<ResHoliday[]>('/platform/energy/holidayCalender/getHolidayByTime', params)
}

export const getHolidayIsSyncApi = () => {
  return GET<{
    tenantId: number
    /** 1 同步，0 不同步 */
    isSync: number
  }>('/platform/energy/holidayCalender/getIsSync')
}

export const setHolidaySyncApi = (params: { isSync: number }) => {
  return GET('/platform/energy/holidayCalender/setSync', params)
}

export type ReqLogPages = {
  /** tenantId */
  businessId: number
  businessModule: 'holiday_calender'
}

export type ResLogPages = {
  creatorName: string
  createTime: number
  operationType: string
}
export const getLogPagesApi = (params: ReqLogPages) => {
  return GET<{
    total: number
    data: ResLogPages[]
  }>('/platform/energy/operationLog/getLogPage', params)
}
