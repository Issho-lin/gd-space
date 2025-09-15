/*
 * @Author: liuyue
 * @Date: 2023-02-22 17:30:31
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-03 15:34:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type productOpParams = {
  status?: number
  categoryId?: string
  subCategoryId?: string
}
/**
 * 设备列表-产品
 */
export const fetchProductOpApi = (params: productOpParams) => {
  return GET('/platform/common/product/list', params)
}

export type deviceListParams = {
  categoryId?: string
  pageSize: number
  pageNum: number
  projectId?: number
  searchKey?: string
  productId?: number
  deviceStatus?: number
  runStatus?: number
  typeCode?: string
  subCategoryId?: string
}

/**
 * 设备列表-列表
 */
export const fetchDeviceListApi = (params: deviceListParams) => {
  return GET('/platform/ibmsPower/devicePage', params)
}

export type deviceStatisticParams = {
  categoryId?: string
  projectId?: number
  subCategoryId?: string
  typeCode?: string
}
/**
 * 设备列表-设备统计信息
 */
export const fetchDeviceStatisticApi = (params: deviceStatisticParams) => {
  return GET('/platform/ibmsPower/deviceStatistic', params)
}

export type SwitchCtrlParams = {
  id: number
  /** 启停状态,0-停止,1-启动 */
  runStatus: number
}
/**
 * 设备列表-设备启停
 */
export const deviceSwitchCtrlApi = (params: SwitchCtrlParams) => {
  return GET('/platform/device/handMovementControl', params)
}

export type ReqDeviceDetail = {
  id: string
}

export type ResDeviceDetail = {
  id: number
  productCode: string
  productName: string
  deviceId: string
  deviceName: string
  projectName: string
  buildingName: string
  floorName: string
  position: string
  deviceCode: string
  longitude: string
  latitude: string
  typeName: string
}
/** 详情-基本信息 */
export const getDeviceDetailApi = (params: ReqDeviceDetail) => {
  return GET<ResDeviceDetail>('/platform/ibmsDevice/getDeviceDetail', params)
}

export type ReqDevTableHeader = {
  deviceType?: string
  productCode: string
}
export type ResDevTableHeader = {
  dataItemCode: string
  dataItemName: string
  keyValue: string
  unit: string
  children: ResDevTableHeader[]
}
/** 详情-设备数据-表头 */
export const getDevTableHeaderApi = (params: ReqDevTableHeader) => {
  return GET<ResDevTableHeader[]>('/platform/ibmsDevice/getTableHeader', params)
}

export type ReqDeviceData = PageType & {
  deviceCode?: string
  deviceType?: string
  productCode?: string
  projectId?: number
  deviceId?: string
  startTime?: string
  endTime?: string
}
export type ResDeviceData = {
  data: string
  id: number
  deviceCode: string
  productCode: string
  collectTime: string
  createTime: string
}
/** 详情-设备数据-列表 */
export const getDeviceDataApi = (params: ReqDeviceData) => {
  return GET<{
    total: number
    records: ResDeviceData[]
  }>('/platform/ibmsDevice/getDeviceData', params)
}

export type ReqExportDeviceData = {
  deviceCode?: string
  deviceType?: string
  productCode?: string
  projectId?: number
  deviceId?: string
  startTime?: string
  endTime?: string
}
/** 详情-设备数据-导出 */
export const exportDeviceDataApi = (params: ReqExportDeviceData) => {
  return POST('/platform/ibmsDevice/exportExcel', params, 'blob')
}

export type ReqCtrlAirConditionalTerminal = {
  deviceIdList: string[]
  /** 启停状态，0-关闭，1-开启 */
  runStatus: number
}
/** 空调末端一键启停 */
export const onOffControlAirConditionalTerminalApi = (params: ReqCtrlAirConditionalTerminal) => {
  return POST('/platform/ibmsDevice/onOffControl', params)
}

export type ReqCtrlAirConditional = {
  deviceIdList: string[]
  /** 启停状态，0-关闭，1-开启 */
  runStatus?: number
  season?: number
  supplyAirTemperature?: number
}
/** 吊顶空调机组控制 */
export const controlAirConditionalApi = (params: ReqCtrlAirConditional) => {
  return POST('/platform/ibmsDevice/airControl', params)
}

export type ReqDynamicRoomDeviceData = {
  deviceCode?: string
  productCode?: string
  projectId?: number
}
export type ResDataItem = {
  dataItemName: string
  unit: string
  dataItemCode: string
  collectData: string
  sort: number
  keyValue: string
  collectTime: string
}
export type ResDynamicRoomDeviceData = {
  his: {
    Temperature: ResDataItem[]
    RunTime1: ResDataItem[]
    AutoStatus: ResDataItem[]
  }
  real: {
    groupId: number
    groupName: string
    groupCode: string
    dataList: ResDataItem[]
    childNodeList: ResDynamicRoomDeviceData['real']
  }[]
}
/** 机房动环-设备数据 */
export const getDynamicRoomDeviceDataApi = (params: ReqDynamicRoomDeviceData) => {
  return GET<ResDynamicRoomDeviceData>('/platform/ibms/monitorGroup/getDeviceData', params)
}

export type ReqCtrlDynamicAir = {
  deviceId: string
  dataItemCode: string
  value: string
}
/** 机房动环-空调控制 */
export const controlDynamicAirApi = (params: ReqCtrlDynamicAir) => {
  return POST('/platform/ibms/monitorGroup/onOffControl', params)
}

/** 机房动环-空调设定 */
export const settingDynamicAirApi = (params: ReqCtrlDynamicAir) => {
  return POST('/platform/ibms/monitorGroup/airControl', params)
}

export type ReqDeviceDataExport = {
  /** 产品ID */
  productId: string
  /** 模糊匹配 */
  deviceName?: string
}

/** 导出设备实时数据 */
export const exportDeviceDataRealApi = (params: ReqDeviceDataExport) => {
  return GET('/platform/ibms/devicedatareal/export', params, 'blob')
}

export type ReqProductProperty = {
  /** 产品编码 */
  productCode: string
}

export type ResProductProperty = {
  id: number
  productCode: string
  deviceType: string
  dataItemName: string
  unit: string
  dataItemCode: string
  keyValue: string
  isFocus: number
  isHide: number
  deleteFlag: number
  createTime: string
  createId: number
  createUserName: string
  updateTime: string
  updateId: number
  updateUserName: string
  accessMode: string
  isSum: boolean
}

/** 查询产品属性 */
export const getProductPropertyApi = (params: ReqProductProperty) => {
  return GET<ResProductProperty[]>('/platform/ibms/deviceProperty/listByProductCode', params)
}

export type ReqCtrlWaterIrrigation = {
  deviceId: number
  status: number
}
export const ctrlWaterIrrigationApi = (params: ReqCtrlWaterIrrigation) => {
  return POST('/platform/waterIrrigation/onOrOff', params)
}
