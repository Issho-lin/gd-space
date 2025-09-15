/*
 * @Author: linqibin
 * @Date: 2022-12-08 10:16:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 09:55:52
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, DELETE } from '@/utils/request'

// 告警统计
export type AlarmStatisType = {
  alarmCount: number
  pendingAlarmCount: number
  processedAlarmCount: number
  ignoredAlarmCount: number
  errorEventAlarmCount: number
  deviceFailureCount: number
}

export const getAlarmStatisApi = () => {
  return GET<AlarmStatisType>('/platform/alarmManagement/getAlarmCount')
}
// 告警列表
export type AlarmListType = {
  id: number
  projectId: number
  projectName: string
  deviceId: string
  deviceName: string
  sourceType: number
  sourceTypeName: string
  alarmTime: string
  alarmTypeId: number
  alarmTypeName: string
  alarmContent: string
  handlingDesc: string
  handlingStatusName: string
  handlingStatus: number
  handleUserId: number
  handler: string
  handlingTime: string
  tableId: number
  tableName: string
  createTime: string
  creator: string
  updateTime: string
  modifier: string
}
export const getAlarmListApi = () => {
  return GET<{
    alarmManagementVOlist: AlarmListType[]
    projectIds: string
  }>('/platform/alarmManagement/getAlarmList')
}

// 获取最近导航菜单
export type ResListType = {
  id: string
  resId: string
  tenantId: number
  resUrl: string
  parentId: string
  resName: string
  resCode: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
  deleteFlag: number
}
export const getResLogListApi = () => {
  return GET<ResListType[]>('/account/resLog/getResLogList')
}

// 删除最近导航
export const deleteResLogApi = (params: { resId: string }) => {
  return DELETE(`/account/resLog/del/${params.resId}`)
}
// 获取快捷入口
export const getQuickEntryListApi = () => {
  return GET<ResListType[]>('/account/entry/getQuickEntryList')
}
// 新增快捷入口
export type AddQuickEntryParams = {
  resId: string
  // tenantId: number
  resUrl: string
  parentId: number | string
  resName: string
  resCode: string
}
export const addQuickEntryApi = (params: AddQuickEntryParams[]) => {
  return POST('/account/entry/addQuickEntry', params)
}
// 删除快捷入口
export const deleteQuickEntryApi = (params: { entryId: string }) => {
  return GET(`/account/entry/delQuickEntry?entryId=${params.entryId}`)
}

// 项目收入统计
export type SumCashAmountType = {
  cashAmount: number
  parkingAmount: number
  otherAmount: number
  accessFlow: number
  accessPeople: number
  parkRateStr: string
  otherRateStr: string
}
export const getSumCashAmountApi = () => {
  return GET<SumCashAmountType>('/platform/homePage/homePageSumCashAmount')
}
// 设备统计
export type DeviceCountType = {
  total: number
  onLineRateStr: string
  offLineRateStr: string
  onLine: number
  offLine: number
  accessDeviceTotal: number
  parkingDeviceTotal: number
  videoDeviceTotal: number
  buildingDeviceTotal: number
}
export const getDeviceCountApi = () => {
  return GET<DeviceCountType>('/platform/homePage/homePageDeviceCount')
}
// 临停月卡统计
export type FlowType = {
  payTime: string
  cashAmount: number
}
export type RevenueType = {
  tempFlow: FlowType[]
  cardFlow: FlowType[]
}
export const getRevenueApi = (params: { type: number }) => {
  return GET<RevenueType>(`/platform/parkingOverview/homepagerevenue?type=${params.type}`)
}

// 新闻列表
export type NewsListType = {
  id: number
  newsContent: string
  versionFlag: number
  creator: number
  modifier: number
  createTime: string
  updateTime: string
}
export const getNewsListApi = () => {
  return GET<NewsListType[]>('/platform/homePage/list')
}
