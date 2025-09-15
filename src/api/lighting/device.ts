/*
 * @Author: linqibin
 * @Date: 2023-05-29 16:11:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-31 10:33:25
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqLightingDevicePage = PageType & {
  productId?: string
  searchKey?: string
}

export enum CategoryKey {
  /** QT-其他，LED-照明灯具，FCC-网关, KG-智能开关,BS-传感器, MC-智能电表 */
  QT = 'QT',
  LED = 'LED',
  FCC = 'FCC',
  KG = 'KG',
  BS = 'BS',
  MC = 'MC',
}
export type ResLightingDevice = {
  deviceId: number
  deviceName: string
  parentId: number
  productId: string
  areaId: number
  areaName: string
  position: string
  serialNumber: string
  /** 在线：online 离线：offline 未激活：notActive */
  status: string
  createTime: string
  registryTime: string
  lastUpdateTime: string
  /** 开关状态，0-关，1-开 */
  switchStatus: number
  categoryName: string
  productName: string
  categoryKey: `${CategoryKey}`
}
/** 获取照明设备列表-分页 */
export const fetchLightingDevicePagesApi = (params: ReqLightingDevicePage) => {
  return GET<{
    total: number
    data: ResLightingDevice[]
  }>('/platform/efflight/effLightDevice/page', params)
}

export type ResLightingProduct = {
  productId: string
  productName: string
  productKey: string
  /** 入网方式 1=以太网.,=2蜂窝,3=WIFI,..,可用值:BEEHIVE,ETHERNET,WIFI */
  networkWay: string
  transportProtocol: string
  /** 产品类型: device("直连设备"),gateway("网关设备"),gatewaySon("网关子设备"),可用值:DEVICE,GATEWAY,GATEWAY_SON */
  productType: string
  description: string
  configuration: string
  metadata: string
  images: string
  categoryId: number
  categoryKey: string
  categoryName: string
  createTime: string
  createUser: string
  lastUpdateTime: string
  lastUpdateUser: string
}
/** 获取所有产品 */
export const fetchLightingProductApi = () => {
  return GET<ResLightingProduct[]>('/platform/effLightProduct/findAll')
}

export type ReqGatewayLight = {
  gatewayIds: number[]
  /** 亮度,0-100 */
  brightness: number
}

/** 控制网关下所有灯具亮度 */
export const controlGatewayLightApi = (params: ReqGatewayLight) => {
  return POST('/platform/efflight/effLightDevice/control', params)
}

export type ReqGatewaySwitch = {
  gatewayIds: number[]
  /** 0-关，1-开 */
  ledSwitch: 0 | 1
}
/** 控制网关开关 */
export const controlGatewaySwitchApi = (params: ReqGatewaySwitch) => {
  return POST('/platform/efflight/effLightDevice/onOff', params)
}

export type ReqGatewayRestart = {
  gatewayIds: number[]
}
/** 重启网关 */
export const restartGatewayApi = (params: ReqGatewayRestart) => {
  return POST('/platform/efflight/effLightDevice/restartGateWay', params)
}

export type ReqLightBrightness = {
  deviceId: number
  /** 亮度,0-100 */
  brightness: number
}
/** 控制单个灯具亮度 */
export const controlLightBrightnessApi = (params: ReqLightBrightness) => {
  return GET('/platform/efflight/effLightDevice/control/single/brightness', params)
}

export type ReqLightSwitch = {
  deviceId: number
  /** 0-关，1-开 */
  ledSwitch: 0 | 1
}
/** 控制单个灯具开关 */
export const controlLightSwitchApi = (params: ReqLightSwitch) => {
  return GET('/platform/efflight/effLightDevice/control/single/switch', params)
}

export type ReqByDeviceId = {
  deviceId: number
}

/** 同步设备状态 */
export const syncDeviceStatusApi = (params: ReqByDeviceId) => {
  return GET('/platform/efflight/effLightDevice/syncDeviceInfo', params)
}

/** 根据设备Id查询当前灯具信息 */
export const fetchLightingDeviceByIdApi = (params: ReqByDeviceId) => {
  return GET<ResLightingDevice>('/platform/efflight/effLightDevice/queryLampByDeviceId', params)
}

export type ResElectricityMeter = {
  id: number
  deviceId: number
  productId: string
  areaId: number
  areaName: string
  /** 当前小时能耗 */
  hourKwh: string
  serialNumber: string
  /** 在线：online 离线：offline 未激活：notActive */
  status: string
  createTime: string
  meterReadingTime: string
  projectId: number
  tenantId: number
  /** 电表累计总能耗 */
  totalKwh: string
}

/** 电表查询实时数据 */
export const fetchElectricityMeterApi = (params: ReqByDeviceId) => {
  return GET<ResElectricityMeter>('/platform/effLightElectricityMeterData/realTimeData', params)
}

export type ReqElectricityMeterHistory = {
  meterReadingTime?: string
  deviceId: number
}

/** 电表查看历史记录-分页查询 */
export const fetchElectricityMeterHistoryApi = (
  params: ReqElectricityMeterHistory & PageType,
) => {
  return GET<{
    total: number
    data: ResElectricityMeter[]
  }>('/platform/effLightElectricityMeterData/page', params)
}

/** 电表查看历史记录-导出excel */
export const exportElectricityMeterHistoryApi = (params: ReqElectricityMeterHistory) => {
  return GET('/platform/effLightElectricityMeterData/exportExcel', params, 'blob')
}

export type ResLightingDeviceStatistics = {
  /** 设备总数 */
  totalCount: number
  /** 在线设备数 */
  onlineCount: number
  /** 离线设备数 */
  offlineCount: number
  /** 未激活设备数 */
  notActiveCount: number
}
/** 设备统计 */
export const fetchLightingDeviceStatisticsApi = () => {
  return GET<ResLightingDeviceStatistics>('/platform/efflight/dataOverview/findDeviceCount')
}
