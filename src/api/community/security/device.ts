/*
 * @Author: kongchao
 * @Date: 2022-04-07 09:00:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-27 09:10:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, DELETE } from '@/utils/request'
export type DeviceStatisType = {
  total: number
  publicAreaEquipment: number
  onLine: number
  offLine: number
}
export type videoListParams = {
  //视频设备查询参数
  pageSize: number
  pageNum: number
  projectId?: number
  // deviceName: string
  searchKey?: string
  /** 1 已绑定，0 未绑定 */
  isBind?: 1 | 0
  /** 设备状态,0未激活;1在线;2离线 */
  deviceStatus?: 0 | 1 | 2
}
// 查询设备（分页）
export const videoDeviceListApi = (params: videoListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/videoDeviceSpace/page', params)
}

// 查询视频设备统计
export const fetchDeviceStatisticApi = () => {
  return GET('/platform/videoDeviceSpace/dayStatistic')
}

export type ListType = {
  id: number
  tenantId: number
  productId: number
  productName: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  lastOnlineTime: null
  creator: string
  modifier: string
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
  devGroup: number
  devGroupName: string
  devScene: string
  devSceneName: string
  publicArea: number | null
  spaceId: number
  spaceName: string
  longitude: string
  latitude: string
  addTime: string
  supplierId: number
  supplierName: string
  bindStatus: number
  buildId: number
  buildName: string
  houseId: number
  houseName: string
  isPtzControl: number
}

export type SaveOrUpdateDeviceParams = {
  deviceName: string
  devGroup: number
  devScene: string
  devGroupName: string
  devSceneName: string
  publicArea: number
  projectId: number
  buildId: number
  buildName: string
  houseId: number
  houseName: string
  longitude: number
  latitude: number
  devId: number
  spaceName: string
  spaceId?: number
  isPtzControl?: number
}
// 绑定空间位置
export const saveDeviceApi = (params: SaveOrUpdateDeviceParams) => {
  return POST('/platform/videoDeviceSpace/save', params)
}
// 空间位置解绑
export const releaseDeviceApi = (params: { id: number }) => {
  return DELETE('/platform/videoDeviceSpace/release', params)
}
// 编辑空间位置
export const updateDeviceApi = (params: SaveOrUpdateDeviceParams) => {
  return POST('/platform/videoDeviceSpace/update', params)
}

export type ReqDevStatist = {
  projectIds?: string
  subCategoryId?: string
}

export type ResDevStatist = {
  total: number
  onLine: number
  offLine: number
  alarmCount: number
}

export const getDevStatistApi = (params: ReqDevStatist) => {
  return GET<ResDevStatist>('/platform/ibmsPower/getDevStatist', params)
}
