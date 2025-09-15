/*
 * @Author: linqibin
 * @Date: 2022-04-29 10:12:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:20:28
 * @Description: 智慧楼控-楼控配置相关api
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export interface FetchSuppilerParams extends PageType {
  projectName?: string
  supplierName?: string
}

export type SupplierListType = {
  id: number
  // 数据同步机制,1-定时抓取,2-实时抓取
  syncType: number
  buildingControlProjectNumber: string
  buildingControlProjectName: string
  supplierProjectName: string
  supplierProjectNumber: string
  createId: number
  createUserName: string
  createTime: string
  updateId: number
  updateUserName: string
  updateTime: string
  deleteFlag: number
  remark: string
  accessPlatformFlag: number
  supplierId: number
  projectId: number
  projectName: string
  tenantId: number
  projectNumber: string
}
// 楼控厂商-分页查询
export const fetchBuildingSuppilerApi = (params: FetchSuppilerParams) => {
  return GET<{
    total: number
    data: SupplierListType[]
  }>('/platform/buildingManufacturer/page', params)
}

export type AddOrEditSupplierParams = {
  id?: number
  projectId: number
  projectName: string
  buildingControlProjectNumber: number
  buildingControlProjectName: string
  supplierId: number
  supplierProjectNumber: number
  supplierProjectName: string
  remark: string
  // 接入平台标识,1-中物互联,其他接入平台按接入先后顺序依次递增
  accessPlatformFlag: number
}
// 楼控厂商-新增
export const addBuildingSupplierApi = (params: AddOrEditSupplierParams) => {
  return POST('/platform/buildingManufacturer/add', params)
}

// 楼控厂商-编辑
export const editBuildingSupplierApi = (params: AddOrEditSupplierParams) => {
  return POST('/platform/buildingManufacturer/edit', params)
}

// 楼控厂商-删除
export const deleteBuildingSupplierApi = (params: { id: number }) => {
  // return POST('/platform/buildingManufacturer/edit', { id: params.id, deleteFlag: 1 })
  return POST('/platform/buildingManufacturer/delete', { id: params.id, deleteFlag: 1 })
}

export type InitSupplierResType = {
  areaInfo: string
  warningInfo: string
  energyConfig: string
  monitorData: string
  deviceInfo: string
}
export type InitSupplierParams = {
  projectId: number
  // 初始化数据类型1-告警范围配置信息,2-区域信息,2-设备信息,4-监控数据.5-能耗配置
  types: number[]
}
// 楼控厂商-初始化
export const initBuildingSupplierApi = (params: InitSupplierParams) => {
  return POST<InitSupplierResType>('/platform/buildingManufacturer/pull', params)
}

export type UpdateShowParams = {
  id: number
  // 是否显示（0-不显示，1-显示）
  isShow: 1 | 0
}
// 楼控厂商-是否显示
export const updateBuildingSupplierShowApi = (params: UpdateShowParams) => {
  return POST('/platform/buildingManufacturer/updateIsShow', params)
}
export interface FetchDataItemParams extends PageType {
  projectId?: number
  deviceName?: string
}

export type DeviceDataItemType = {
  id: number
  deviceId: number
  deviceName: string
  projectId: number
  dataItemId: number
  dataItemName: string
  unit: string
  isFocus: number
  isHide: number
  supplierProjectNumber: string
  systemProjectId: number
  systemProjectName: string
  createId: number
  createUserName: string
  createTime: string
  updateId: number
  updateUserName: string
  updateTime: string
  deleteFlag: number
  // 接入平台标识,1-中物互联,其他接入平台按接入先后顺序依次递增
  accessPlatformFlag: number
  tenantId: number
  range: string
}
// 设备监控数据-分页查询
export const fetchBuildingDeviceDataItemApi = (params: FetchDataItemParams) => {
  return GET<{
    total: number
    data: DeviceDataItemType[]
  }>('/platform/buildingManufacturer/quertyDataItemData', params)
}

export type UpdateDataItemParams = {
  data: {
    isHide: number
    deviceId: number
    systemProjectId: number
    dataItemId: number
  }[]
}
// 设备监控数据-显示隐藏
export const updateBuildingDeviceDataItemApi = (params: UpdateDataItemParams) => {
  return POST('/platform/buildingManufacturer/updateDataItemData', params)
}

export type ShowManufactureType = {
  accessPlatformFlag: string
  buildingControlProjectName: string
  buildingControlProjectNumber: string
  createId: number
  createTime: string
  createUserName: string
  deleteFlag: number
  id: number
  isShow: number
  projectId: number
  projectName: string
  supplierId: number
  supplierProjectName: string
  supplierProjectNumber: string
  syncType: number
  tenantId: number
  updateId: number
  updateTime: string
  updateUserName: string
}
// 已显示的可选择厂商列表
export const fetchManufactureByIsShowApi = () => {
  return POST<ShowManufactureType[]>(
    '/platform/buildingManufacturer/queryManufactureByIsShow',
    {},
    'json',
    { __NO_SURVEY__: true },
  )
}
