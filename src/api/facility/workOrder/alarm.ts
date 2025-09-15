/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:44:12
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-25 09:24:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ReqAlarmOrderDetail = {
  id: number
  typeCode: string
}
export type ResAlarmOrderDetail = {
  alarmDetailsInfoVO: {
    id: number
    workCode: string
    businessCode: string
    businessName: string
    createTime: number
    currentHandler: string
  }
  initiatorVO: {
    id: number
    initiatorName: string
    initiatorMobile: string
  }
  alarmInfo: {
    id: number
    workOrderId: number
    /** 告警级别 危险:DANGER 重要:MAJOR 次要:MINOR 警告:WARN 不确定:UNSURE */
    alarmLevel: string
    alarmProperty: string
    alarmPropertyName: string
    alarmThreshold: string
    reportedValue: string
    alarmTime: number
    filePath: string
    content: string
    warningSource: string
    alarmTypeName: string
  }
  deviceInfo: {
    id: number
    workOrderId: number
    categoryId: string
    categoryName: string
    subCategoryId: string
    subCategoryName: string
    deviceId: number
    deviceName: string
    deviceCode: string
    deviceLocation: string
  }
  workFlowBusiness: {
    closed: boolean
    taskHandler: boolean
    taskId: string
    choiceNextAssignee: string
    businessCode: string
    businessName: string
    procInstId: string
  }
}
/** 告警工单详情 */
export const getAlarmOrderDetailApi = (params: ReqAlarmOrderDetail) => {
  return GET<ResAlarmOrderDetail>('/facility/workOrderPool/alarmDetails', params)
}
