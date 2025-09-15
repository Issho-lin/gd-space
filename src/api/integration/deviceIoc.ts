/*
 * @Author: liuyue
 * @Date: 2023-03-16 14:59:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:23:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

/** 实时告警记录 */
export const fetchWarninginfoListApi = (params: { projectId: number }) => {
  return GET('/ioc/ibms/warninginfo/list', params)
}

/** 告警态势 */
export const fetchWarninginfoTrendApi = (params: { projectId: number; type: number }) => {
  return GET('/ioc/ibms/warninginfo/trend', params)
}

export type ParkingDataType = {
  projectId: number
  energyType: string
}

/** 总能耗分析 */
export const fetchWarninginfoEnergyApi = (params: ParkingDataType) => {
  return GET('/ioc/ibms/warninginfo/energy', params)
}

export type WarninginfoAbnormal = {
  projectId: number
  timeType: number
}

/** 设备异常统计 */
export const fetchWarninginfoAbnormalApi = (params: WarninginfoAbnormal) => {
  return GET('/ioc/ibms/warninginfo/abnormal', params)
}

/** 今日能耗统计 */
export const fetchWarninginfoConsumptionApi = (params: { projectId: number }) => {
  return GET('/ioc/ibms/warninginfo/consumption', params)
}

/** 设备状态统计 */
export const fetchWarninginfoStatusCountApi = (params: { projectId: number }) => {
  return GET('/ioc/ibms/warninginfo/statusCount', params)
}

/** 设备类型统计 */
export const fetchWarninginfoTypeCountApi = (params: { projectId: number }) => {
  return GET('/ioc/ibms/warninginfo/typeCount', params)
}

export type MapDeviceType = {
  deviceId: number
  deviceName: string
  projectId: number
  deviceCode: string
  spaceName: string
  longitude: string
  latitude: string
  deviceStatus: number
  deviceTypeName: string
}
/** IOC地图设备 */
export const fetchMapDeviceApi = (params: { projectId: number; type: number }) => {
  return GET<{
    platformDevice: MapDeviceType[]
    videoDevice: MapDeviceType[]
  }>('/ioc/ibms/warninginfo/mapDevice', params)
}

/** IOC设备数据 */
export const fetchDeviceDetailsApi = (params: { devId: number }) => {
  return GET('/ioc/ibms/warninginfo/deviceDetails', params)
}

export type FetchRunDataParams = {
  devId: number
}

// 获取实时运行数据
export const fetchDeviceRunDataApi = (params: FetchRunDataParams) => {
  return GET('/ioc/ibms/warninginfo/deviceDetails', params, 'json')
}
