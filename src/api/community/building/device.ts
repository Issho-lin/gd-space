/*
 * @Author: linqibin
 * @Date: 2022-05-17 16:08:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:21:35
 * @Description: 楼控设备相关api
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, DELETE } from '@/utils/request'

export interface FetchDeviceListParams extends PageType {
  projectId: number
  // houseId?: number
  houseName?: string
  areaParentName?: string
  searchKey?: string
  // typeId?: number
  typeName?: string
}

export type DeviceListType = {
  id: number
  projectId: number
  deviceId: number
  deviceName: string
  deviceShortName: string
  deviceTypeId: number
  deviceTypeName: string
  areaId: number
  areaName: string
  areaParentId: number
  areaParentName: string
  extendAddress: string
  paramId: number
  paramName: string
  // 0非重点，1重点
  isFocus: number
  supplierCode: string
  systemProjectId: number
  systemProjectName: string
  createTime: string
  updateTime: string
  createId: number
  createUserName: string
  updateUserName: string
  // 0未删除，1已删除
  deleteFlag: number
  accessPlatformFlag: number
  tenantId: number
  // 0未激活;1在线;2离线
  deviceStatus: number
  categoryId: number
  categoryName: string
  subCategoryId: number
  subCategoryName: string
  spaceName: string
  longitude: string
  latitude: string
  bindStatus: number
  // 1.0在线，其他离线
  collectData: string
  spaceProjectId: number
}
// 楼控设备管理-分页查询
export const fetchBuildingDeviceListApi = (params: FetchDeviceListParams) => {
  return GET<{
    total: number
    data: DeviceListType[]
  }>('/platform/buildingcontrol/platform-device/page', params)
}

export type CollectDeviceParams = {
  projectId: number
  deviceId: number
}
// 楼控设备-添加收藏
export const addCollectBuildingDeviceApi = (params: CollectDeviceParams) => {
  return POST('/platform/buildingcontrol/platform-device/addCollectDevice', params)
}

// 楼控设备-取消收藏
export const cancelCollectBuildingDeviceApi = (params: CollectDeviceParams) => {
  return POST('/platform/buildingcontrol/platform-device/cancelCollectDevice', params)
}

// 楼控设备-删除
export const deleteBuildingDeviceApi = (params: { id: number }) => {
  return DELETE(`/platform/buildingcontrol/platform-device/delete/${params.id}`)
}

export type EditDeviceParams = {
  id: number
  areaParentId: number
  areaParentName: string
  areaId: number
  areaName: string
}
// 楼控设备-编辑-修改设备房归属
export const editBuildingDeviceApi = (params: EditDeviceParams) => {
  return POST('/platform/buildingcontrol/platform-device/update', params)
}

export type EditDeviceSpaceParams = {
  // spaceId: number
  spaceName: string
  longitude: string
  latitude: string
  projectId: number
  deviceId: number
}
// 楼控设备-编辑-修改设备绑定信息
export const editBuildingDeviceSpaceApi = (params: EditDeviceSpaceParams) => {
  return POST('/platform/platformDeviceSpace/update', params)
}

export type AddDeviceParams = {
  deviceId: number
  deviceName: string
  areaId: number
  areaName: string
  systemProjectId: number
  systemProjectName: string
  areaParentId: number
  areaParentName: string
}
// 楼控设备-新增
export const addBuildingDeviceApi = (params: AddDeviceParams) => {
  return POST('/platform/buildingcontrol/platform-device/save', params)
}

export type FetchDeviceTypeParams = {
  projectId: number
  parentId: number | null
  paramLevel: number
}

export type DeviceParamType = {
  id: number
  paramName: string
  paramLevel: number
  parentId: number
  tenantId: number
  systemProjectId: number
  systemProjectName: string
  houseNum: number
}
// 设备分类查询
export const fetchBuildingDeviceParamApi = (params: FetchDeviceTypeParams) => {
  return GET<DeviceParamType[]>('/platform/platformSystemParamType/list', params)
}

export type UpdateDeviceTypeParams = {
  id: number
  paramName: string
}

// 设备分类编辑
export const updateBuildingDeviceParamApi = (params: UpdateDeviceTypeParams) => {
  return POST('/platform/platformSystemParamType/update', params)
}

export type AddDeviceTypeParams = {
  paramName: string
  parentId: number
  systemProjectId: number
  systemProjectName: string
}
// 设备分类新增
export const addBuildingDeviceParamApi = (params: AddDeviceTypeParams) => {
  return POST<number>('/platform/platformSystemParamType/save', params)
}

// 设备分类删除
export const deleteBuildingDeviceParamApi = (params: { id: number }) => {
  return DELETE(`/platform/platformSystemParamType/delete/${params.id}`)
}

export type FetchDeviceHouseParams = {
  houseLevel: number
  parentId: number | null
  projectId: number
}

export type DeviceHouseType = {
  id: number
  houseName: string
  houseLevel: number
  parentId: number
  parentName: string
  tenantId: number
  systemProjectId: number
  systemProjectName: string
  houseNum: number
}
// 设备房查询
export const fetchBuildingDeviceHouseApi = (params: FetchDeviceHouseParams) => {
  return GET<DeviceHouseType[]>('/platform/platformDeviceHouseManage/list', params)
}

export type AddDeviceHouseParams = {
  houseName: string
  parentId: number
  systemProjectId: number
  systemProjectName: string
}

// 设备房新增
export const addBuildingDeviceHouseApi = (params: AddDeviceHouseParams) => {
  return POST<number>('/platform/platformDeviceHouseManage/save', params)
}

export type UpdateDeviceHouseParams = {
  id: number
  houseName: string
}
// 设备房编辑
export const updateBuildingDeviceHouseApi = (params: UpdateDeviceHouseParams) => {
  return POST('/platform/platformDeviceHouseManage/update', params)
}

// 设备房删除
export const deleteBuildingDeviceHouseApi = (params: { id: number }) => {
  return DELETE(`/platform/platformDeviceHouseManage/delete/${params.id}`)
}

export interface FetchDeviceByHouseParams extends PageType {
  projectId: number
  houseId: number
  searchKey?: string
}

export type BindDeviceParams = {
  spaceName: string
  systemProjectId: number
  longitude: string
  latitude: string
  devId: number
}
// 设备绑定
export const bindBuildingDeviceApi = (params: BindDeviceParams) => {
  return POST('/platform/platformDeviceSpace/save', params)
}

export type ReleaseDeviceParams = {
  projectId: number
  deviceId: number
}
// 设备解绑
export const releaseBuildingDeviceApi = (params: ReleaseDeviceParams) => {
  return POST('/platform/platformDeviceSpace/release', params)
}

export type SaveRepairRecordParams = {
  projectId: number
  projectName: string
  deviceId: string
  deviceName: string
  position: string
  faultDesc: string
  remarks?: string
  recordTime: string
}
// 设备报修
export const saveBuildingDeviceRepairRecordApi = (params: SaveRepairRecordParams) => {
  return POST('/platform/repairRecord/save', params)
}

export type FetchDeviceAllParams = {
  projectId: number
  searchKey?: string
}
export type DeviceAllType = {
  id: number
  deviceId: string
  deviceName: string
  spaceName: string
  // 0未激活;1在线;2离线
  deviceStatus: number
}
// 获取楼控设备列表-添加时选择
export const fetchBuildingDevieceAllApi = (params: FetchDeviceAllParams) => {
  return GET<DeviceAllType[]>(
    '/platform/buildingcontrol/platform-device/buildingControlPage',
    params,
  )
}
