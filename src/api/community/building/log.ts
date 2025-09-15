/*
 * @Author: linqibin
 * @Date: 2022-05-09 18:48:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:23:21
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type FetchDeviceClassifyParams = {
  projectId: number
}
export type DeviceClassifyType = {
  paramId: number
  paramName: string
  childPlatformDevice: {
    projectId: number
    deviceId: number
    deviceName: string
  }[]
}
// 获取实时运行数据设备树
export const fetchRunDeviceClassifyApi = (params: FetchDeviceClassifyParams) => {
  return GET<DeviceClassifyType>(
    '/platform/buildingcontrol/platform-device/getDeviceClassify',
    params,
  )
}

export type FetchRunDataParams = {
  ProjectID: number
  DeviceID: number
}

export type DeviceRunDataType = {
  DataItemID: number
  DeviceID: number
  CollectTime: string
  ProjectID: number
  AreaID: number
  Rangs: string
  CollectData: string
  DataItemName: string
  Unit: string
  DeviceName: string
}

// 获取实时运行数据
export const fetchDeviceRunDataApi = (params: FetchRunDataParams) => {
  return POST<{
    data: {
      FAction: string
      Message: string
      Result: number
      FObject: DeviceRunDataType[]
    }
  }>('/platform/thirdBuildingSuppliers/queryDeviceRunData', params, 'json', { __NO_SURVEY__: true })
}

// 获取历史数据设备树
export const fetchHistoryDeviceClassifyApi = (params: FetchDeviceClassifyParams) => {
  return GET<DeviceClassifyType>(
    '/platform/buildingcontrol/platform-device/getDeviceByClassify',
    params,
  )
}

export type FetchHistoryDataParams = {
  data: {
    deviceId: number
    dataItemId: number
    startDate?: string
    endDate?: string
    systemProjectId: number
    baseQueryVO: {
      pageNum: number
      pageSize: number
    }
  }
}

export type HistoryDataType = {
  createTime: string
  zero: number
  one: number
  two: number
  three: number
  four: number
  five: number
  six: number
  seven: number
  eight: number
  nine: number
  ten: number
  eleven: number
  twelve: number
  thirteen: number
  fourteen: number
  fifteen: number
  sixteen: number
  seventeen: number
  eighteen: number
  nineteen: number
  twenty: number
  twentyone: number
  twentytwo: number
  twentythree: number
  orderNumber: number
}

// 获取历史运行数据
export const fetchDeviceHistoryDataApi = (params: FetchHistoryDataParams) => {
  return POST<{
    total: number
    data: HistoryDataType[]
  }>('/platform/buildingcontrol/platform-device/queryDeviceDataHistory', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ExportHistoryDataParams = {
  data: {
    deviceId: number
    deviceName: string
    dataItemId: number
    dataItemName: string
    startDate: string
    endDate: string
    systemProjectId: number
    projectName: string
    paramName: string
  }
}
// 导出历史数据
export const exportDeviceHistoryDataApi = (params: ExportHistoryDataParams) => {
  return POST('/platform/buildingcontrol/platform-device/exportHistoryData', params, 'blob')
}

export type ExportCurrentDataParams = {
  ProjectID: number
  DeviceID: number
  projectName: string
  paramName: string
  deviceName: string
}
// 导出实时运行数据
export const exportDeviceCurrentDataApi = (params: ExportCurrentDataParams) => {
  return POST('/platform/thirdBuildingSuppliers/exportRunData', params, 'blob')
}
