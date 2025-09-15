/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:40
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-05 10:03:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { POST } from '@/utils/request'

export type FetchAlarmListParams = PageType & {
  name?: string
  categoryId?: string
  deviceId?: number
  deviceName?: string
}
export type AlarmListType = {
  id: number
  deviceId: number
  name: string
  /** 告警等级,1-提醒,2-一般,3-严重,4-紧急 */
  grade: number
  gradeName?: string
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
  alarmId: string
  removeAlarmTime: string
  buildingId: string
  buildingName: string
  floorId: string
  floorName: string
  alarmTypeName: string
  alarmAddress: string
  keepWatchRecordId: string
  externalkeepWatchId: string
  processFeedback: string
  /** 事件级别,1-普通事件,2-紧急事件,3-重大事件,4-一般事件 */
  eventLevel: string
  noticeTel: string
  processPicUrls: {
    imagePath: string
    url: string
  }[]
  dealContent: string
  dealId: number
  dealName: string
  dealTime: string
  operator: string
  relationDvList: {
    id: string
    deviceId: string
    relationDeviceId: string
  }[]
}
/** 查询告警记录列表 */
export const fetchAlarmListApi = (params: FetchAlarmListParams) => {
  return POST<{
    total: number
    data: AlarmListType[]
  }>('/platform/ibms/warninginfo/page', params, 'json', { __NO_SURVEY__: true })
}

/** 消警 */
export const removeAlarmApi = (params: { id: number }) => {
  return POST('/platform/ibms/warninginfo/removeAlarm', params)
}
