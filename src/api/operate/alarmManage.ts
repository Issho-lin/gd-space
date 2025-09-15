/*
 * @Author: liuyue
 * @Date: 2022-07-21 15:41:29
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-22 10:28:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type AlarmListParams = {
  pageNum: number
  pageSize: number
  projectId: number
  sourceType: number
  alarmTypeId: number
  handlingStatus: number
  beginTime: string
  endTime: string
}

// 告警列表
export const fetchAlarmListApi = (params: AlarmListParams) => {
  return GET('/platform/alarmManagement/page', params)
}

export type AlarmDetailParams = {
  tableName: string
  tableId: number
  id: number
}

// 告警详情
export const fetchAlarmDetailApi = (params: AlarmDetailParams) => {
  return GET('/platform/alarmManagement/detail', params)
}

export type UpdateAlarmParams = {
  handlingStatus: number
  handlingDesc: string
  id: number
}

//处理告警
export const updateAlarmManagementApi = (params: UpdateAlarmParams) => {
  return POST('/platform/alarmManagement/updateAlarmManagement', params)
}

export type ConstantsParamsType =
  | 'alarm_management.alarm_type_id' //告警类型
  | 'alarm_management.source_type' //来源
  | 'alarm_management.handling_status' //处理状态

export type FetchConstantsParams = {
  constantsType: ConstantsParamsType
}

// 系统常量
export const fetchConstantsApi = (params: FetchConstantsParams) => {
  return GET('/platform/common/constants/list', params)
}
