/*
 * @Author: liuyue
 * @Date: 2023-04-26 10:17:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-07 10:58:15
 * @Description: 事件中心
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type eventPageParams = {
  pageNum: number
  pageSize: number
  projectId?: number
  searchKeyType?: string
  searchKey?: string
  startTime?: string
  endTime?: string
  eventStatus?: number
}

// 列表
export const fetchEventPageApi = (params: eventPageParams) => {
  return GET('/operation/linkageEvent/list', params)
}

export type exportEventParams = {
  projectId?: number
  searchKeyType?: string
  searchKey?: string
  startTime?: string
  endTime?: string
}

// 导出
export const exportEventApi = (params: exportEventParams) => {
  return GET('/operation/linkageEvent/exportExcel', params, 'blob')
}

export type handleEventParams = {
  projectId?: number
  linkageEventIds: string
  eventProcessingDesc: string
}

// 批量处理
export const handleEventApi = (params: handleEventParams) => {
  return POST('/operation/linkageEvent/modify', params)
}

export type messageDetailParams = {
  logId: number
  projectId?: number
  pageSize: number
  pageNum: number
}

// 消息通知
export const fetchMessageDetailApi = (params: messageDetailParams) => {
  return GET('/operation/linkageEvent/messageDetail', params)
}

// 设备执行
export const executeEventPageApi = (params: messageDetailParams) => {
  return GET('/operation/linkageEvent/executeDetail', params)
}

export type forwardWorkParams = {
  workOrderSource: number
  workOrderTemplateId: number
  warningInfo: any
  linkageEventId: number
  picUrl: string[]
}

// 转发工单
export const forwardWorkApi = (params: forwardWorkParams) => {
  return POST('/operation/linkageEvent/workOrder', params)
}

export type ReqAlarmToWorkOrder = {
  id: number
  sceneId: number
  runLogId: number
  sceneName: string
  tenantId: number
  projectId: number
  projectAddress: string
  projectName: string
  devId: number
  deviceId: string
  deviceCode: string
  deviceName: string
  deviceAddress: string
  eventStatus: number
  eventLevel: number
  eventName: string
  eventCode: string
  eventType: string
  eventTypeName: string
  eventCondition: string
  eventConditionValue: string
  eventConditionValueName: string
  eventConditionReportedValue: string
  eventTriggerTime: string
  eventDuration: string
  eventProcessingTime: string
  eventProcessingDesc: string
}
/** 告警转工单 */
export const alarmToWorkOrderApi = (params: ReqAlarmToWorkOrder) => {
  return POST<number>('/facility/workOrderPool/saveLinkageEventOrder', params)
}

export type ReqAlarmToWorkOrderStatus = {
  id: number
  workOrderId: number
}
/** 告警转工单状态变更 */
export const alarmToWorkOrderStatusApi = (params: ReqAlarmToWorkOrderStatus) => {
  return POST('/operation/linkageEvent/updateWorkOrderId', params)
}
