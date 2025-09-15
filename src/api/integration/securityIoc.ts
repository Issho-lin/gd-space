/*
 * @Author: linqibin
 * @Date: 2023-03-15 16:48:57
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-23 10:02:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ProjectType = {
  projectName: string
  projectArea: number
  projectAddress: string
}
/** 安防大屏获取项目信息 */
export const fetchProjectInfoApi = (params: { projectId: number }) => {
  return GET<ProjectType>('/ioc/iocSecurity/info', params)
}

export type DeviceSituationType = {
  offLine: number
  abnormal: number
  onLine: number
  total: number
}
/** 安防大屏设备概况 */
export const fetchDeviceSituationApi = (params: { projectId: number }) => {
  return GET<DeviceSituationType>('/ioc/iocSecurity/situation', params)
}

export type DeviceStatusCountType = {
  offLine: number
  total: number
  hitch: number
  abnormal: number
}
/** 安防大屏设备状态统计数据 */
export const fetchDeviceStatusCountApi = (params: { projectId: number }) => {
  return GET<DeviceStatusCountType>('/ioc/iocSecurity/statusCount', params)
}

/** 安防大屏设备分类统计数据 */
export const fetchDeviceTypeCountApi = (params: { projectId: number }) => {
  return GET<{ name: string; value: number }[]>('/ioc/iocSecurity/typeCount', params)
}

export type ParkingDataType = {
  parkingTotal: number
  parkingLot: number
  carFlow: number
}
/** 安防大屏车场数据 */
export const fetchParkingDataApi = (params: { projectId: number }) => {
  return GET<ParkingDataType>('/ioc/iocSecurity/parking', params)
}

export type AxisType = {
  xpos: string
  flow: number
}
export type CarFlowType = {
  inFlow: AxisType[]
  outFlow: AxisType[]
}
/** 安防大屏车行数据 */
export const fetchCarFlowApi = (params: { projectId: number }) => {
  return GET<CarFlowType>('/ioc/iocSecurity/carFlow', params)
}

export type AccessInfoType = {
  buildNum: number
  total: number
  doorNum: number
}
/** 安防大屏门禁数据 */
export const fetchAccessInfoApi = (params: { projectId: number }) => {
  return GET<AccessInfoType>('/ioc/iocSecurity/accessInfo', params)
}

/** 安防大屏人形数据 */
export const fetchPersonFlowApi = (params: { projectId: number }) => {
  return GET<AxisType[]>('/ioc/iocSecurity/personFlow', params)
}

export type WarnNumType = {
  total: number
  untreatedNum: number
  treatedNum: number
}
/** 安防大屏告警统计数据 */
export const fetchWarnNumApi = (params: { projectId: number; type: number }) => {
  return GET<WarnNumType>('/ioc/iocSecurity/warnNum', params)
}

export type WarnListType = {
  id: number
  alarmTime: string
  alarmData: string
  /** 状态，1：未处理，2：已处理 */
  status: number
}
/** 安防大屏实时告警列表 */
export const fetchWarnListApi = (params: { projectId: number }) => {
  return GET<WarnListType[]>('/ioc/iocSecurity/warnList', params)
}

export type CameraType = {
  devId: number
  deviceId: string
  deviceName: string
  projectId: number
  projectName: string
}
/** 视频设备信息 */
export const fetchCameraListApi = (params: { projectId: number }) => {
  return GET<CameraType[]>('/ioc/iocProj/focusDevice', params)
}
