/*
 * @Author: linqibin
 * @Date: 2024-08-26 09:10:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-26 09:16:11
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqMeterReadingRecord = PageType & {
  meterType: string
  planMeterTime?: string
  planName?: string
}

export type ResMeterReadingRecord = {
  id: number
  projectId: number
  planId: number
  planName: string
  planCode: string
  meterType: string
  meterAmount: number
  planMeterTime: string
  taskStatus: number
  checkStatus: number
  taskHandler: number
  publicTaskPoolDispatcherIds: string
  publicTaskPoolHandlerIds: string
  taskApproverIds: string
  subTaskList: {
    id: number
    parentId: number
    deviceCode: string
    deviceName: string
    position: string
    lastMeterReadingTime: string
    previousReading: string
    currentReading: string
    dosage: string
    currentMeterReadingTime: string
    meterType: string
  }[]
  remark: string
  hasCheckPermissions: boolean
  hasDispatchPermissions: boolean
  hasReceivePermissions: boolean
}

export const getMeterReadingRecordApi = (params: ReqMeterReadingRecord) => {
  return GET<{ total: number; records: ResMeterReadingRecord[] }>(
    '/platform/energy/meterReading/getTaskRecord',
    params,
  )
}

export const getMeterRecordDetailApi = (params: { id: number }) => {
  return GET<ResMeterReadingRecord>('/platform/energy/meterReading/getTaskRecordDetail', params)
}

export type ReqApproved = {
  id: number
  remark: string
}
export const approvedMeterRecordApi = (params: ReqApproved[]) => {
  return POST('/platform/energy/meterReading/approved', params)
}
export const rejectMeterRecordApi = (params: ReqApproved[]) => {
  return POST('/platform/energy/meterReading/reject', params)
}
