/*
 * @Author: linqibin
 * @Date: 2023-03-22 10:01:25
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-22 16:27:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ProductListType = {
  productId: string
  productName: string
  productCode: string
}
/** 产品列表 */
export const fetchProductListApi = () => {
  return GET<ProductListType[]>('/dataprocess/device/list')
}

export type DeviceStatisType = {
  total: number
  onLine: number
  offLine: number
  alarmCount: number
}
/** 设备概览 */
export const fetchDeviceStatisApi = (params?: { productCode?: string }) => {
  return GET<DeviceStatisType>('/dataprocess/device/statistics', params)
}

export interface DevicePageParams extends PageType {
  searchKey?: string
  /** 设备运行状态，1：告警；2：正常 */
  deviceStatus?: number
  /** 设备状态，1：在线；2：离线 */
  onlineStatus?: number
  /** 1：时间倒序，2：时间正序 */
  createTimeType?: number
}
export type DevicePageType = {
  id: string
  deviceName: string
  deviceCode: string
  deviceId: string
  deviceStatus: number
  productId: string
  productName: string
  productCode: string
  address: string
  createTime: string
  onlineStatus: number
}
/** 设备列表分页 */
export const fetchDevicePageApi = (params: DevicePageParams) => {
  return GET<{
    total: number
    data: DevicePageType[]
  }>('/dataprocess/device/page', params)
}

export type DeviceDataType = {
  id: string
  deviceCode: string
  deviceName: string
  productName: string
  productCode: string
  reportTime: string
  data: string
  tenementCode: string
  projectCode: string
  state: string
}
/** 设备数据 */
export const fetchDeviceDataApi = (params: { deviceCode: string }) => {
  return GET<DeviceDataType>('/dataprocess/device/data', params)
}

/** 刷新 */
export const refreshDeviceInfoApi = () => {
  return GET('/dataprocess/device/deviceInfo')
}

export type DeviceMatterType = {
  deviceCode: string
  deviceId: string
  deviceName: string
  id: string
  productCode: string
  productId: string
  productName: string
  modelData: string
}
/** 获取物模型 */
export const fetchDeviceMatterApi = (params: { deviceId: string }) => {
  return GET<DeviceMatterType>('dataprocess/devicematter/queryByDeviceId', params)
}
