/*
 * @Author: liuyue
 * @Date: 2023-02-09 09:09:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 10:21:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

/**电梯设备**/
export type StatisticByCategoryParams = {
  categoryId: string
  subCategoryId?: string
}
/** 根据分类统计设备信息 */
export const statisticByCategoryApi = (params: StatisticByCategoryParams) => {
  return POST('/platform/device/statisticByCategory', params, 'json', { __NO_SURVEY__: true })
}

export type FetchDeviceListParams = {
  projectIds?: number[]
  categoryId: number
  subCategoryId?: number
  pageNum?: number
  pageSize?: number
  deviceName?: string
}
/** 查询设备信息-根据项目 */
export const fetchDeviceListApi = (params: FetchDeviceListParams) => {
  return POST('/platform/device/queryDevicePage', params, 'json', { __NO_SURVEY__: true })
}

export type ExportDeviceExcelParams = {
  projectIds?: number[]
  categoryId?: number
  subCategoryId?: number
  deviceName?: string
}
/** 设备导出 */
export const exportDeviceExcelApi = (params: ExportDeviceExcelParams) => {
  return POST('/platform/device/exportExcel', params, 'blob')
}

export type FetchDeviceWarnParams = {
  pageNum?: number
  pageSize?: number
  deviceId?: number
}

/** 设备列表的告警记录 */
export const fetchDeviceWarnApi = (params: FetchDeviceWarnParams) => {
  return GET('/platform/ibms/warninginfo/queryDeviceWarning', params)
}

/** 告警列表 **/
export type StatisticAlarmInfoParams = {
  categoryId: string
  subCategoryId?: string
}
/** 根据分类统计告警信息 */
export const statisticAlarmInfoApi = (params: StatisticAlarmInfoParams) => {
  return POST('/platform/ibms/warninginfo/statisticsAlarmInfo', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type FetchWarningListParams = {
  projectIds: number[]
  categoryId: number
  subCategoryId: number
  pageNum: number
  pageSize: number
  searchKey: string
  status: number
  grade: number
  alarmTimeSort?: 'ASC' | 'DESC'
  alarmLevelSort?: 'ASC' | 'DESC'
  alarmStartTime?: string
  alarmEndTime?: string
}
/** 查询告警列表-根据项目 */
export const fetchWarningListApi = (params: FetchWarningListParams) => {
  return POST('/platform/ibms/warninginfo/page', params, 'json', { __NO_SURVEY__: true })
}

export type ExportWarningExcelParams = {
  projectIds: number[]
  categoryId: number
  subCategoryId: number
  deviceName: string
}

/** 导出 */
export const exportWarningExcelApi = (params: ExportWarningExcelParams) => {
  return POST('/platform/ibms/warninginfo/exportExcel', params, 'blob')
}

export type RemoveAlarmParams = {
  id: number
  fireAlarmReasons?: number
  fireAlarmReasonsDesc?: string
  fireAlarmReasonsRemak?: string
}
/** 消警 */
export const removeAlarmApi = (params: RemoveAlarmParams) => {
  return POST('/platform/ibms/warninginfo/removeAlarm', params)
}
