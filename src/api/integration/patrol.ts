/*
 * @Author: linqibin
 * @Date: 2023-01-13 10:04:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-15 14:41:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { POST } from '@/utils/request'

export type PatrolListParams = {
  projectIds?: number[]
  keepWatchStaffName?: string
  keepWatchStartTime?: string
  keepWatchEndTime?: string
}

export type PatrolRecordType = {
  keepWatchId: number
  projectId: number
  projectName: string
  keepWatchPosition: string
  keepWatchStaffId: string
  keepWatchStaffName: string
  keepWatchTime: string
  keepWatchImgList: string[]
  keepWatchResult: string
  eventState: string
  externalKeepWatchId: string
  deviceId: string
  deviceName: string
  deviceCode: string
}
/** 查询巡更记录 */
export const fetchPatrolListApi = (params: PatrolListParams & PageType) => {
  return POST<{
    total: number
    data: PatrolRecordType[]
  }>('/platform/ibms/keepWatchRecord/page', params, 'json', { __NO_SURVEY__: true })
}

export type SyncRecordParams = {
  deviceCode: string
  keepWatchTime: string
  staffId: string
  staffName: string
  imgs: {
    url: string
  }[]
}

/** 同步巡更记录 */
export const syncPatrolRecordApi = (params: SyncRecordParams) => {
  return POST('/platform/ibms/keepWatchRecord/syncKeepWatchRecord', params)
}

/** 导出同步记录 */
export const exportPatrolRecordApi = (params: PatrolListParams) => {
  return POST('/platform/ibms/keepWatchRecord/exportExcel', params, 'blob')
}

export type PatrolAlarmParams = {
  projectIds?: number[]
  searchKey?: string
  /** 消警状态,1-未消警,2-已消警 */
  status?: number
  alarmStartTime?: string
  alarmEndTime?: string
}
export type PatrolAlarmType = {
  id: number
  deviceId: number
  name: string
  /** 告警等级,1-提醒,2-一般,3-严重,4-紧急 */
  grade: number
  /** 消警状态,1-已消警,2-未消警 */
  status: number
  statusName: string
  projectId: number
  projectName: string
  alarmData: string
  alarmTime: string
  deviceName: string
  alarmPicUrl: string[]
  installAddress: string
  alarmId: number
  removeAlarmTime: string
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  alarmTypeName: string
  alarmAddress: string
  keepWatchRecordId: number
  externalkeepWatchId: number
  processFeedback: string
  /** 事件级别,1-普通事件,2-紧急事件,3-重大事件,4-一般事件 */
  eventLevel: string
  noticeTel: string
  /** 处理图片地址 */
  processPicUrls: {
    imagePath: string
    url: string
  }[]
  /** 处理状态：1-待处理，2-已处理 */
  handlingStatus: number
  imagePath: string
}
/** 查询告警列表-根据项目 */
export const fetchPatrolAlarmApi = (params: PatrolAlarmParams & PageType) => {
  return POST<{
    total: number
    data: PatrolAlarmType[]
  }>('/platform/ibms/warninginfo/page', params, 'json', { __NO_SURVEY__: true })
}

/** 导出告警列表 */
export const exportPatrolAlarmApi = (params: PatrolAlarmParams) => {
  return POST('/platform/ibms/warninginfo/exportKeepWatchWarninExcel', params, 'blob')
}

/** 消警 */
export const removeAlarmApi = (params: { id: number }) => {
  return POST('/platform/ibms/warninginfo/removeAlarm', params)
}

export type ProcessAlarmParams = {
  id: number
  dealContent: string
  eventLevel: number
  processPicUrls: {
    url: string
  }[]
}
/** 处理 */
export const processAlarmApi = (params: ProcessAlarmParams) => {
  return POST('/platform/ibms/warninginfo/processAlarm', params)
}
