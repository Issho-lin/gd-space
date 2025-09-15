/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-13 09:34:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type FlowChartType = {
  xpos: string
  flow: number
}

export type FlowPieType = {
  name: string
  percent: number
  num: number
  sum: number
}

/** 进出口客流数据 */
export const fetchDeviceFlowApi = (params: { type: number; projectId?: number }) => {
  return GET<FlowPieType[]>('/platform/ibms/passengerFlowStatistics/inOutPassengerFlow', params)
}

export type CurrrentFlowType = {
  inFlow: FlowChartType[]
  outFlow: FlowChartType[]
}
/** 实时客流数据 */
export const fetchCurrentFlowApi = (params?: { projectId?: number }) => {
  return GET<CurrrentFlowType>('/platform/ibms/passengerFlowStatistics/passengerDayFlow', params)
}

export type HistoryFlowType = {
  passengerFlow: {
    inOutTime: string
    flow: number
  }[]
}
/** 历史客流数据 */
export const fetchHistoryFlowApi = (params: { type: number; projectId?: number }) => {
  return GET<HistoryFlowType>('/platform/ibms/passengerFlowStatistics/history', params)
}

/** 客流人数统计 */
export const fetchFlowStatisApi = (params: {
  type: number
  siteName: string
  projectId?: number
}) => {
  return GET<CurrrentFlowType>('/platform/ibms/passengerFlowStatistics/passengerNumFlow', params)
}

export type ResArea = {
  deviceCode: string
  deviceName: string
}
/** 区域下拉 */
export const fetchAreaListApi = (params?: { projectId?: number }) => {
  return GET<ResArea[]>('/platform/ibms/passengerFlowStatistics/areaList', params)
}

export type ReqDevicePage = PageType & {
  searchKey?: string
}

export type ResDevicePages = {
  id: number
  projectId: number
  projectName: string
  productCode: number
  productName: string
  deviceId: string
  deviceName: string
  deviceCode: string
  deviceStatus: number
  deviceStatusDes: string
  runStatus: number
  runStatusDes: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
}

export const getDevicePageApi = (params: ReqDevicePage) => {
  return GET<{
    total: number
    data: ResDevicePages[]
  }>('/platform/ibms/passengerFlowStatistics/getDevicePage', params)
}

export type ResTodayTomorrowFlow = {
  today: number
  tomorrow: number
}
export const getTodayTomorrowPassengerFlowApi = (params?: { projectId?: number }) => {
  return GET<ResTodayTomorrowFlow>(
    '/platform/ibms/passengerFlowStatistics/getTodayTomorrowPassengerFlow',
    params,
  )
}

/* ===========================================参数配置========================================== */
export type ReqPassengerConfigPages = PageType & {
  projectId: number
  searchKey?: string
}
export type ResPassengerConfigPages = {
  id: number
  projectId: number
  projectName: string
  statisticalIndicatorName: string
  statisticalIndicatorCode: string
  deviceList: {
    deviceId: string
    deviceName: string
    deviceCode: string
    typeCode: string
    typeName: string
  }[]
  sort: number
  showStatus: number
  creator: number
  modifier: number
  createTime: string
  updateTime: string
}
/** 参数配置分页 */
export const getPassengerConfigPagesApi = (params: ReqPassengerConfigPages) => {
  return GET<{ total: number; data: ResPassengerConfigPages[] }>(
    '/platform/ibmsPassengerConfig/page',
    params,
  )
}

export type ResPassengerConfigDevice = {
  deviceId: string
  deviceName: string
  deviceCode: string
  typeCode: string
  typeName: string
}
/** 参数配置-设备查询 */
export const getPassengerConfigDevicePagesApi = (params: ReqPassengerConfigPages) => {
  return GET<{ total: number; data: ResPassengerConfigDevice[] }>(
    '/platform/ibmsPassengerConfig/devicePage',
    params,
  )
}

export type ReqAddPassengerConfig = {
  projectId: number
  projectName: string
  statisticalIndicatorName: string
  deviceList: {
    deviceId: string
    deviceName: string
    deviceCode: string
    typeCode: string
    typeName: string
  }[]
  sort: number
  /** 运行显示，1：显示，0：不显示 */
  showStatus: number
}
/** 参数配置新增 */
export const addPassengerConfigApi = (params: ReqAddPassengerConfig) => {
  return POST('/platform/ibmsPassengerConfig/save', params)
}

export type ReqUpdatePassengerConfig = { id: number } & ReqAddPassengerConfig
/** 参数配置编辑 */
export const updatePassengerConfigApi = (params: ReqUpdatePassengerConfig) => {
  return POST('/platform/ibmsPassengerConfig/update', params)
}

export type ReqDeletePassengerConfig = {
  id: number
  projectId: number
}
/** 参数配置删除 */
export const deletePassengerConfigApi = (params: ReqDeletePassengerConfig) => {
  return POST('/platform/ibmsPassengerConfig/delete', params)
}
