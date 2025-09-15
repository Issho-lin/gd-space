/*
 * @Author: liuyue
 * @Date: 2022-07-21 15:41:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-21 09:46:32
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { POST } from '@/utils/request'

// 告警列表
export const fetchAlarmTreeListApi = () => {
  return POST('/operation/alarmProductCategory/getTreeList', undefined, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqAlarmToWorkOrder = {
  projectId: number
  projectName: string
  content: string
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  installAddress: string
  alarmData: string
  alarmTime: string
  alarmLevel: string
  alarmProperty: string
  alarmPropertyName: string
  alarmThreshold: string
  deviceId: number
  deviceCode: string
  deviceName: string
  categoryId: string
  categoryName: string
}
/** 告警转工单 */
export const alarmToWorkOrderApi = (params: ReqAlarmToWorkOrder) => {
  return POST<number>('/facility/workOrderPool/saveIbmsAlarm', params)
}

export type ReqAlarmToWorkOrderStatus = {
  id: number
  workOrderId: number
  type: number
}
/** 告警转工单状态变更 */
export const alarmToWorkOrderStatusApi = (params: ReqAlarmToWorkOrderStatus) => {
  return POST('/platform/ibms/intrusionAlarm/saveAlarmStatus', params)
}

/** 填充告警工单信息 */
export const alarmToWorkOrderFillApi = (params: {
  id: number
  tempContent: string
  code?: string
}) => {
  return POST<string>('/platform/ibms/warninginfo/fillWorkOrderTemplate', params)
}
