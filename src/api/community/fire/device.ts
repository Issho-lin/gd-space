/*
 * @Author: linqibin
 * @Date: 2022-12-20 09:31:10
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-22 11:20:19
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type DeviceStatisType = {
  /**设备总数*/
  allNum: string
  /**报警设备总数*/
  alarmNum: string
  /**报警设备所占比例*/
  alarmRate: string
  /**故障设备总数*/
  brokenNum: string
  /**故障设备所占比例*/
  brokenRate: string
  /**失联设备总数*/
  loseNum: string
  /**失联设备所占比例*/
  loseRate: string
  /**正常设备总数*/
  normalNum: string
  /**正常设备所占比例*/
  normalRate: string
}

export const getDeviceStatisApi = (params: { projectId: number }) => {
  return GET<DeviceStatisType>('/platform/fireDevice/statusStat', params)
}

export type SearchDeviceParams = {
  searchKey?: string
  projectId?: number
  devStatus?: number
}
export type FetchDeviceParams = PageType & SearchDeviceParams

export type FireDeviceType = {
  projectId: number
  projectName: string
  supplierId: number
  supplierName: string
  deviceId: string
  devTypeId: number
  devTypeName: string
  deviceName: string
  devStatus: number
  devStatusDes: string
  systemType: number
  systemName: string
  systemTypeName: string
  ownerName: string
  buildingName: string
  drawingName: string
  location: string
  deviceCode: string
  devMac: string
  longitude: string
  latitude: string
  createTime: string
  updateTime: string
  createUserName: string
  updateUserName: string
}
export const fetchDeviceListApi = (params: FetchDeviceParams) => {
  return GET<{
    total: number
    data: FireDeviceType[]
  }>('/platform/fireDevice/page', params)
}
// 导出
export const exportDeviceListApi = (params: SearchDeviceParams) => {
  return GET('/platform/fireDevice/export', params, 'blob')
}

export type WarningParams = {
  deviceName: string
  deviceId: string
  projectId: number
  supplierId: number
}

export type FetchWarningParams = WarningParams & PageType

export type DeviceWarningType = {
  deviceId: string
  devTypeName: string
  devStatus: string
  devStatusDes: string
  devHandleState: string
  createTime: string
}
// 预警记录
export const fetchDeviceWarningApi = (params: FetchWarningParams) => {
  return GET<{
    total: number
    data: DeviceWarningType[]
  }>('/platform/fireWarn/deviceFireWarnpage', params)
}
