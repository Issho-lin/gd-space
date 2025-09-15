/*
 * @Author: linqibin
 * @Date: 2022-01-05 18:54:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-05 10:47:47
 * @Description: 开放平台设备管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, POSTFORM, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageSize: number
  pageNum: number
  productId?: number
  searchKey?: string
  withRealData?: boolean
}

export type ListType = {
  id: number
  productId: number
  productName: string
  productCode: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  lastOnlineTime: string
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
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  position: string
  deviceCode: string
  typeCode: string
  areaCode: string
  point3d: string
  realDatas: any[]
}

export const fetchDeviceListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/device/page', params)
}

export type AddOrUpdateDeviceParams = {
  id?: number
  productId: number
  deviceId: string
  deviceName: string
  projectId: number
  projectName?: string
  buildingId?: number
  buildingName?: string
  floorId?: number
  floorName?: string
  deviceMac?: string
  deviceIp?: string
  deviceSn?: string
  subnetMask?: string
  dnsServer?: string
  deviceIds?: string
  latitude?: number
  longitude?: number
}

export const addDeviceApi = (params: AddOrUpdateDeviceParams) => {
  return POST('/platform/device/save', params)
}

export const updateDeviceApi = (params: AddOrUpdateDeviceParams) => {
  return POST('/platform/device/update', params)
}

export const deleteDeviceApi = (params: { id: number }) => {
  return DELETE('/platform/device/delete', params)
}

export type DeviceStatisType = {
  total: number
  notActive: number
  onLine: number
  offLine: number
}
export const fetchDeviceStatisticApi = () => {
  return GET<DeviceStatisType>('/platform/device/statistic')
}

export const fetchDeviceByProductIdApi = (params: { productId: number }) => {
  return GET<ListType[]>('/platform/device/productDevice', params)
}
export type DebugDeviceParams = {
  productId: number
  deviceId: string
  funcMsg: string
  funcSsid: string
}
export type DebugRequestLogType = {
  logMsg: string
  logTime: string
}
export const debugDeviceApi = (params: DebugDeviceParams) => {
  return POST<DebugRequestLogType[]>('/platform/device/debug', params)
}

export type DeviceInfoType = {
  dataName: string
  dataVal: string
  dataTime: string
}

export const fetchDeviceInfoApi = (params: { id: number }) => {
  return GET<DeviceInfoType[]>('/platform/device/deviceData', params)
}

export type ReqIoTDevice = {
  productId: number
  projectCode: string
}

export type ResIoTDevice = {
  deviceName: string
  deviceCode: string
  deviceId: string
  deviceStatus: string
}

/** 查询IoT设备 */
export const fetchIoTDeviceApi = (params: ReqIoTDevice) => {
  return GET<ResIoTDevice[]>('/platform/device/getIotDevice', params)
}

/** 下载设备导入模板 */
export const downloadDeviceTemplateApi = () => {
  return GET('/platform/device/importExcelTemplate', {}, 'blob')
}

export type ReqImportDevice = {
  file: File
  productId: string
  projectId: number
  projectCode: string
  projectName: string
  parentDid?: number
}
/** 设备批量导入 */
export const importDeviceApi = (params: ReqImportDevice) => {
  return POSTFORM('/platform/device/importExcel', params, 'blob')
}
/** 关联设备分页 */
export type ReqBindDevicePage = PageType & {
  categoryId?: string
  deviceName?: string
  productId?: number
  subCategoryId?: string
  deviceId: string
}
export type ResBindDevicePage = {
  id: number
  productName: string
  deviceName: string
  relationDeviceId: string
}
export const fetchBindDevicePageApi = (params: ReqBindDevicePage) => {
  return GET<{ total: number; data: ResBindDevicePage[] }>(
    '/platform/productDeviceRelation/page',
    params,
  )
}
/** 删除关联设备 */
export type ReqBindDeviceDel = { id: number }
export const fetchBindDeviceDelApi = (params: ReqBindDeviceDel) => {
  return POST('/platform/productDeviceRelation/delete', params)
}
/** 添加关联设备 */
export type ReqBindDeviceCreate = {
  deviceId: string
  relationDeviceId: number
}
export const fetchBindDeviceCreateApi = (params: ReqBindDeviceCreate[], deviceId?: string) => {
  return POST(`/platform/productDeviceRelation/save?deviceId=${deviceId}`, params)
}
/** 查询关联设备 */
export type ReqBindDeviceList = {
  deviceId: string
}
export const fetchBindDeviceListApi = (params: ReqBindDeviceList) => {
  return GET<{ deviceId: string; id: number }[]>(
    '/platform/productDeviceRelation/queryByRelationDevice',
    params,
  )
}

export type ReqDeviceListByFloor = {
  projectId: number
  areaCode?: string
  buildingId?: number
  floorId?: number
  categoryId?: string
  subCategoryId?: string
  devId?: number
  typeCode?: string
}
export type ResDeviceList = {
  devId: number
  deviceId: string
  deviceName: string
  /** 设备状态,0未激活;1在线;2离线,3告警 */
  deviceStatus: number
  /** 设备状态描述, 0未激活;1在线;2离线,3告警 */
  deviceStatusDes: string
  position: string
  point3d: string
  productType: string
  productTypeName: string
  areaName: string
  buildingName: string
  floorName: string
  categoryName: string
  subCategoryName: string
  updateTime: string
}
export const getDeviceListByFloorApi = (params: ReqDeviceListByFloor) => {
  return POST<ResDeviceList[]>('/platform/device/getDevice3d', params, 'json', {
    __NO_SURVEY__: true,
  })
}
