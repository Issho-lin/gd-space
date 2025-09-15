/*
 * @Author: linqibin
 * @Date: 2025-06-06 16:02:46
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-10 14:27:14
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ResServiceArea = {
  entryCarCount: number
  exitCarCount: number
  totalTraffic: number
  onSiteCarCount: number
}
export const getCarStatisticsApi = () => {
  return GET<ResServiceArea>('/platform/smartService/carStatistics')
}

export type ReqCarTrafficStatistics = {
  trafficType: number
}
export type ResChart = {
  xpos: string
  flow: number
}
export type ResCarTraffic = {
  inFlow: ResChart[]
  outFlow: ResChart[]
}
export const getCarTrafficStatisticsApi = (params: ReqCarTrafficStatistics) => {
  return GET<ResCarTraffic>('/platform/smartService/carTrafficStatistics', params)
}

export const getWarningStatisticsApi = (params: ReqCarTrafficStatistics) => {
  return GET<ResChart[]>('/platform/smartService/warningStatistics', params)
}

export type ResWarningRealTimeList = {
  alarmName: string
  alarmTime: string
}
export const getWarningRealTimeListApi = () => {
  return GET<ResWarningRealTimeList[]>('/platform/smartService/warningRealTimeList')
}

export type ResWorkOrderStatusCount = {
  total: number
  completed: number
  processing: number
  notAccepted: number
}
export const getWorkOrderStatusCountApi = () => {
  return GET<ResWorkOrderStatusCount>('/facility/workOrderPool/workOrderStatusCount')
}

export type ResWorkOrderList = {
  content: string
  typeName: string
  orderStatus: string
  hourTime: string
}
export const getWorkOrderListApi = () => {
  return GET<ResWorkOrderList[]>('/facility/workOrderPool/workOrderList')
}

export type ResCarRealTimeRecords = {
  entryExitType: string
  carNumber: string
  eventTime: string
}
export const getCarRealTimeRecordsApi = () => {
  return GET<ResCarRealTimeRecords[]>('/platform/smartService/getCarRealTimeRecords')
}

export type ReqCarRecordPages = {
  projectId?: number
  startTime: string
  endTime: string
  entryExitType?: number
}
export type ResCarRecordPages = {
  id: number
  projectId: number
  projectName: string
  entryExitType: number
  carNumber: string
  carType: string
  carTemperature: string
  measureTime: string
  entryTime: string
  exitTime: string
  entryPicUrl: string
  exitPicUrl: string
}
export const getCarRecordPagesApi = (params: PageType & ReqCarRecordPages) => {
  return GET<{ total: number; data: ResCarRecordPages[] }>('/platform/smartService/page', params)
}

export const exportCadrRecordApi = (params: ReqCarRecordPages) => {
  return GET('/platform/smartService/export', params, 'blob')
}
