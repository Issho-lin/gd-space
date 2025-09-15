/*
 * @Author: linqibin
 * @Date: 2022-05-18 08:43:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:28:00
 * @Description: 楼控设备监控相关api
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type FetchMonitorHouseParentParams = {
  systemProjectId: number
}
export type MonitorHouseParentType = {
  id: number
  deviceId: number
  deviceName: string
  areaParentId: number
  areaParentName: string
  areaId: number
  areaName: string
  isError: boolean
}
// 查询设备房分组
export const fetchBuildingMonitorHouseParentApi = (params: FetchMonitorHouseParentParams) => {
  return GET<MonitorHouseParentType[]>('/platform/realtimeMonitoring/houseParentlist', params)
}

export type FetchMonitorHouseParams = {
  systemProjectId: number
  areaParentId: number
  // 0非重点，1重点关注
  isFocus?: 0 | 1
}

export type MonitorHouseType = {
  id: number
  deviceId: number
  deviceName: string
  areaParentId: number
  areaParentName: string
  areaId: number
  areaName: string
}
// 查询设备房
export const fetchBuildingMonitorHouseApi = (params: FetchMonitorHouseParams) => {
  return GET<MonitorHouseType[]>('/platform/realtimeMonitoring/list', params)
}

export type FetchMonitorDeviceParams = {
  systemProjectId: number
  areaParentId: number
  areaId: number
  // 0非重点，1重点关注
  isFocus?: 1 | 0
}

export type MonitorDeviceType = {
  id: number
  deviceId: number
  deviceName: string
  deviceTypeCode: string
  areaParentId: number
  areaParentName: string
  areaId: number
  areaName: string
  // 0非重点，1重点关注
  isFocus: 1 | 0
  // 0运行，1异常
  runningType: 1 | 0
  // 不为null为告警
  alarmData: string | null
  // 1.0为故障
  collectData: string
}
// 查询设备
export const fetchBuildingMonitorDeviceApi = (params: FetchMonitorDeviceParams) => {
  return GET<MonitorDeviceType[]>('/platform/realtimeMonitoring/deviceList', params)
}

export type FetchMonitorItemParams = {
  systemProjectId: number
  deviceId: number
  date?: string
}

export type MonitorItemType = {
  id: number
  dataItemId: number
  dataItemName: string
  collectData: number
  // 0运行，1异常
  runningType: 1 | 0
  unit: string
}
// 查询监控数据项
export const fetchBuildingMonitorItemApi = (params: FetchMonitorItemParams) => {
  return GET<MonitorItemType[]>('/platform/realtimeMonitoring/projectList', params)
}

export type FetchMonitorLineParams = {
  deviceId: number
  date: string
  dataItemId: number
  estateProjectId: number
}
export type MonitorLineType = {
  unit: string
  max: string
  data: {
    X: string
    Y: number
  }[]
}
// 查询监控数据图表
export const fetchBuildingMonitorLineApi = (params: FetchMonitorLineParams) => {
  return POST<MonitorLineType>('/platform/realtimeMonitoring/getChartLine', params)
}

export type FetchTypeAndErrorParams = {
  systemProjectId: number
  deviceId: number
}

export type TypeAndErrorType = {
  deviceTypeParamName: string
  todayErrorNum: number
  totalErrorNum: number
}
// 查询设备类型和异常数
export const fetchBuildingMonitorTypeAndErrorApi = (params: FetchTypeAndErrorParams) => {
  return GET<TypeAndErrorType>('/platform/realtimeMonitoring/typeAndError', params)
}

export type FetchStatisParams = {
  systemProjectId: number
  areaParentId: number
  areaId?: number
  isFocus?: 1
}
export type MonitorStatisType = {
  deviceNum: number
  deviceRunningNum: number
  deviceErrorNum: number
  deviceAlarmNum: number
}
// 设备数量统计
export const fetchBuildingMonitorStatisApi = (params: FetchStatisParams) => {
  return GET<MonitorStatisType>('/platform/realtimeMonitoring/deviceNum', params)
}

export interface MonitorDeviceNewType extends MonitorDeviceType {
  typeAndErrorVO: TypeAndErrorType
  monitoringProjectVO: MonitorItemType[]
}
// 查询设备-查询设备-包含异常与数据项
export const fetchBuildingMonitorDeviceNewApi = (params: FetchMonitorDeviceParams) => {
  return GET<MonitorDeviceNewType[]>('/platform/realtimeMonitoring/deviceListPage', params)
}
