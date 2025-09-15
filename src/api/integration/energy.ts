/*
 * @Author: liuyue
 * @Date: 2023-02-15 16:20:01
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-24 15:30:01
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

/******************抄表记录开始***********************/
export type FetchMeterReadingRecordParams = {
  pageNum: number
  pageSize: number
  projectId?: number
  subCategoryId?: number
  deviceId?: number
  startTime?: string
  endTime?: string
  deviceStatus?: number
}

/** 抄表记录分页查询 */
export const fetchMeterReadingRecordApi = (params: FetchMeterReadingRecordParams) => {
  return GET('/platform/ibms/meterReadingRecord/page', params)
}

export type ExportMeterReadingRecordParams = {
  projectId?: number
  subCategoryId?: number
  deviceId?: string
  startTime?: string
  endTime?: string
  deviceStatus?: number
}

/** 设备导出 */
export const exportMeterReadingRecordApi = (params: ExportMeterReadingRecordParams) => {
  return GET('/platform/ibms/meterReadingRecord/exportExcel', params, 'blob')
}

export type FetchMeterReadingDetailsParams = {
  deviceId: number
}

/** 抄表记录详情 */
export const fetchMeterReadingDetailsApi = (params: FetchMeterReadingDetailsParams) => {
  return GET('/platform/ibms/meterReadingRecord/queryDetailsPage', params)
}
/******************抄表记录结束***********************/

/************************ 实时记录开始 *********************************/
export type FetchMeterRealTimeRecordParams = {
  pageNum: number
  pageSize: number
  projectId?: number
  searchKey?: string
  subCategoryId?: number
  deviceId?: string
}

/** 信息发布记录 */
export const fetchMeterRealTimeRecordApi = (params: FetchMeterRealTimeRecordParams) => {
  return GET('/platform/ibms/meterRealTimeRecord/page', params)
}

export type ExportMeterRealTimeRecordParams = {
  projectId?: number
  searchKey?: string
  subCategoryId?: number
  deviceId?: string
}

/** 信息发布记录导出 */
export const exportMeterRealTimeRecordApi = (params: ExportMeterRealTimeRecordParams) => {
  return GET('/platform/ibms/meterRealTimeRecord/exportExcel', params, 'blob')
}
/************************ 发布记录结束 *********************************/

/************************ 仪表配置开始 *********************************/
export type MeterConfigListParams = {
  projectId?: number
  /** 产品类别id */
  subCategoryId?: string
  /** 设备状态（0未激活;1在线;2离线;3故障） */
  deviceStatus?: number
  /** 设备名称或者设备id */
  searchDeviceKey?: string
  /** 用户姓名/编号 */
  searchKey?: string
}
export type MeterConfigListType = {
  id: number
  projectName: string
  tenantId: number
  clientCode: string
  clientName: string
  mobile: string
  buildingId: number
  buildingCode: string
  buildingName: string
  projectId: number
  clientId: number
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  deviceId: string
  deviceName: string
  /** 设备状态（0未激活;1在线;2离线;3故障） */
  deviceStatus: number
  deleteFlag: number
  createTime: string
  createId: number
  updateTime: string
  updateId: number
}
/** 仪表配置分页查询 */
export const fetchMeterConfigListApi = (params: MeterConfigListParams & PageType) => {
  return GET<{
    total: number
    data: MeterConfigListType[]
  }>('/platform/ibms/clientDevice/page', params)
}

export type AddMeterConfigParams = {
  projectId: number
  projectName: string
  clientId: number
  deviceId: string
}[]
/** 仪表配置添加 */
export const addMeterConfigApi = (params: AddMeterConfigParams) => {
  return POST('/platform/ibms/clientDevice/add', params)
}

/** 仪表配置编辑 */
export const updateMeterConfigApi = (params: AddMeterConfigParams) => {
  return POST('/platform/ibms/clientDevice/update', params)
}

/** 仪表配置删除 */
export const deleteMeterConfigApi = (params: { id: number }) => {
  return GET('/platform/ibms/clientDevice/delete', params)
}

/** 仪表配置导出Excel */
export const exportMeterConfigListApi = (params: MeterConfigListParams) => {
  return GET('/platform/ibms/clientDevice/exportExcel', params, 'blob')
}

export type MeterConfigClientType = {
  clientId: number
  clientCode: string
  clientName: string
  clientType: number
  globalCode: string
  mobile: string
  gender: number
  clientNation: string
  clientNationality: string
  clientCertificateType: number
  clientCertificateCode: string
  certificatePath: string
  projectId: number
  projectCode: string
  projectName: string
  buildingId: number
  buildingCode: string
  buildingName: string
  houseId: number
  houseCode: string
  houseName: string
  thirdPartyHouseCode: string
  maritalStatus: number
  occupation: string
  company: string
  leaseTime: string
  remark: string
  education: number
  clientPhoto: string
  showImgPath: string
  deleteFlag: number
  externalBuildingUnit: string
  userId: string
  registerType: number
}
/** 仪表配置添加（查询住户信息） */
export const fetchMeterConfigClientApi = (params: { projectId: number }) => {
  return GET<MeterConfigClientType[]>('/platform/ibms/clientDevice/queryClientFeignList', params)
}

export type MeterConfigDeviceParams = PageType & {
  searchKey?: string
  subCategoryIds: string
  projectId: number
}
export type MeterConfigDeviceType = {
  id: number
  tenantId: number
  productId: number
  productName: string
  deviceId: number
  deviceName: string
  deviceStatus: number
  lastOnlineTime: string
  creator: number
  modifier: number
  createTime: string
  updateTime: string
  projectId: number
  projectName: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  deviceMac: string
  deviceIp: string
  deviceSn: string
  subnetMask: string
  dnsServer: string
  activeTime: string
  supplierId: number
  supplierName: string
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  position: string
  deviceCode: string
  runStatus: number
  protocolType: number
}
/** 仪表配置添加（分页查询设备信息） */
export const fetchMeterConfigDeviceApi = (params: MeterConfigDeviceParams) => {
  return GET<{
    total: number
    data: MeterConfigDeviceType[]
  }>('/platform/device/page', params)
}

export type IMeterDeviceType = {
  categoryId: string
  subCategoryId: string
  subCategoryName: string
  subCategoryStatus: number
  subCategoryImage: string
  standardModel: string
  sort: number
  creator: string
  modifier: string
  createTime: string
  updateTime: string
}
/** 仪表配置产品类别查询 */
export const fetchMeterDeviceTypeApi = () => {
  return GET<IMeterDeviceType[]>('/platform/productSubCategory/queryByCategoryId', {
    categoryId: 'energy_consu',
  })
}

/** 仪表配置编辑（分页查询设备信息） */
export const fetchMeterConfigEditDeviceApi = (
  params: MeterConfigDeviceParams & { deviceIds: string },
) => {
  return GET<{
    total: number
    data: MeterConfigDeviceType[]
  }>('/platform/device/queryDevicePage', params)
}

export type MeterConfigBindedDeviceParams = {
  clientId: number
  subCategoryId?: string
}
export type MeterConfigBindedDeviceType = {
  id: number
  tenantId: number
  projectId: number
  projectName: string
  clientId: number
  deviceId: string
  deleteFlag: number
  createTime: string
  createId: number
  updateTime: string
  updateId: number
}
/** 仪表配置编辑（查询已经勾选的设备） */
export const fetchMeterConfigBindedDeviceApi = (params: MeterConfigBindedDeviceParams) => {
  return POST<MeterConfigBindedDeviceType[]>(
    '/platform/ibms/clientDevice/querySelectedList',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}
/************************ 仪表配置结束 *********************************/
