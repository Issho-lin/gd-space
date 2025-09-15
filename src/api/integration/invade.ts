/*
 * @Author: linqibin
 * @Date: 2023-01-12 11:52:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 10:21:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type InvadeAlarmParams = {
  projectId?: number
  searchKey?: string
  startTime?: string
  endTime?: string
  deviceId?: string
  /*** 状态 ，1 ：未消警 */
  handlingStatus?: number
  alarmTimeSort?: 'ASC' | 'DESC'
  alarmLevelSort?: 'ASC' | 'DESC'
}

export type FetchAlarmParams = InvadeAlarmParams & PageType

export type InvadeAlarmType = {
  id: number
  projectId: number
  projectName: string
  deviceName: string
  deviceId: string
  alarmLocation: string
  alarmTypeId: number
  alarmTypeName: string
  alarmDesc: string
  alarmTime: string
  handlingStatus: number
  handlingStatusName: string
  imagePath: string
  deviceCode: string
  productCode: string
}
/** 报警列表 */
export const fetchInvadeAlarmListApi = (params: FetchAlarmParams) => {
  return GET<{
    total: number
    data: InvadeAlarmType[]
  }>('/platform/ibms/intrusionAlarm/page', params)
}

/** 报警导出  */
export const exportInvadeAlarmApi = (params: InvadeAlarmParams) => {
  return GET('/platform/ibms/intrusionAlarm/exportExcel', params, 'blob')
}

export type InvadeDetailType = {
  projectId: number
  projectName: string
  deviceName: string
  deviceId: string
  alarmLocation: string
  alarmTypeId: number
  alarmTypeName: string
  alarmDesc: string
  alarmTime: string
  handlingStatus: number
  handlingStatusName: string
  handlingFeedback: string
  handleUserId: number
  handler: string
  handlingTime: string
  scenePicture1: string
  scenePicture2: string
  scenePicture3: string
  scenePicture4: string
  scenePicture5: string
  eventLevelId: number
  eventLevelName: string
  processedPicture1: string
  processedPicture2: string
  processedPicture3: string
  processedPicture4: string
  processedPicture5: string
  createTime: string
  creator: number
  modifier: number
  updateTime: string
}
/** 报警详情 */
export const getInvadeAlarmDetailApi = (params: { id: number }) => {
  return GET<InvadeDetailType>('/platform/ibms/intrusionAlarm/detail', params)
}

export type HandleAlarmParams = {
  id: number
  handlingFeedback: string
  eventLevelId: number
  processedPicture1: string
  processedPicture2: string
  processedPicture3: string
  processedPicture4: string
  processedPicture5: string
}
/** 处理报警 */
export const handleInvadeAlarmApi = (params: HandleAlarmParams) => {
  return POST('/platform/ibms/intrusionAlarm/handle', params)
}

export type CancelInvadeAlarmParams = {
  id: number
  fireAlarmReasons?: number
  fireAlarmReasonsDesc?: string
  fireAlarmReasonsRemak?: string
}

/** 消警 */
export const cancelInvadeAlarmApi = (params: CancelInvadeAlarmParams) => {
  return POST('/platform/ibms/intrusionAlarm/cancel', params)
}

export type ReqIntrusionDefencePages = PageType & {
  searchKey?: string
  projectId?: number
}

export type ResIntrusionDefencePage = {
  id: number
  projectId: number
  projectName: string
  deviceName: string
  deviceId: string
  deviceType: number
  deviceCode: string
  defenceNumber: string
  defenceType: number
  defenceName: string
  /** 防区状态;0：未知,1：在线，2：离线,3：报警,4：未准备 */
  defenceStatus: number
  /** 布撤防状态;0 未知状态，1：外出布防，2：在家布防 ,3：撤防状态 4：布防延时 */
  depRemStatus: number
  defenceTypeName: string
  deviceTypeName: string
}
/** 布防列表-分页查询 */
export const getIntrusionDefencePagesApi = (params: ReqIntrusionDefencePages) => {
  return GET<{
    total: number
    data: ResIntrusionDefencePage[]
  }>('/platform/intrusionDefence/page', params)
}

export type ReqIntrusionDefence = {
  deviceId: string
  /** 布防操作 1:布防 2:在家布防 3 撤防 5:强制布防 */
  gateModel: number
  /** 布防编码，0或空标识设备布防 */
  defenceNumber: string
}
/** 布防--布防/撤防 */
export const intrusionDefenceApi = (params: ReqIntrusionDefence) => {
  return POST('/platform/intrusionDefence/operator', params)
}
