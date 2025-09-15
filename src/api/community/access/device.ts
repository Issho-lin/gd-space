/*
 * @Author: linqibin
 * @Date: 2022-01-17 08:49:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-30 17:39:23
 * @Description: 门禁设备接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, DELETE } from '@/utils/request'

export type DeviceStatisType = {
  total: number
  notActive: number
  onLine: number
  offLine: number
}
// 查询设备统计
export const fetchDeviceStatisticApi = () => {
  return GET<DeviceStatisType>('/platform/accessDevice/statistic')
}

export type FetchListParams = {
  pageSize: number
  pageNum: number
  searchKey?: string
}

export type ListType = {
  id: number
  productId: number
  productName: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  lastOnlineTime: string
  projectId: number
  projectName: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  accessType: number
  accessTypeName: string
  buildId: number
  buildName: string
  openMode: string
  openModeName: string
  longitude: string
  latitude: string
  addTime: string
  bindStatus?: number
  supplierCode: string
  supplierId: number
  supplierName: string
}
// 查询设备（分页）
export const fetchDeviceListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/accessDevice/page', params)
}

export type SaveOrUpdateDeviceParams = {
  devId: number
  accessType: number
  projectId: number
  buildId: number
  buildName: string
  openMode: string
  longitude: string
  latitude: string
}
// 绑定空间位置
export const saveDeviceApi = (params: SaveOrUpdateDeviceParams) => {
  return POST('/platform/accessDevice/save', params)
}
// 编辑空间位置
export const updateDeviceApi = (params: SaveOrUpdateDeviceParams) => {
  return POST('/platform/accessDevice/update', params)
}
// 空间位置解绑
export const releaseDeviceApi = (params: { id: number }) => {
  return DELETE('/platform/accessDevice/release', params)
}

export type BuildDeviceType = {
  buildId: number
  buildName: string
  houseName: string
  thirdPartyHouseCode: string
  checked: boolean
  accessType: number
}

export type FetchBuildDeviceParams = {
  projectId: number
  userId?: string
}
// 查询项目设备空间
export const fetchBuildDeviceApi = (params: FetchBuildDeviceParams) => {
  return GET<BuildDeviceType[]>('/platform/accessDevice/deviceByProjId', params)
}

export type BuildDeviceNewType = {
  // 是否支持刷卡，true 是，false 否
  supportCard: boolean
  icCardNo: string
  spaceList: BuildDeviceType[]
  authType: number
}
// 查询项目设备空间-新版
export const fetchBuildDeviceNewApi = (params: FetchBuildDeviceParams) => {
  return GET<BuildDeviceNewType>('/platform/accessDevice/authSpace', params)
}

export type FetchGrantedListParams = {
  pageSize: number
  pageNum: number
  searchKey?: string
  devId: number
}

export type GrantedListType = {
  devId: number
  userId: string
  deviceName: string
  accessType: number
  buildName: string
  openMode: number
  validityStartTime: string
  validityTime: string
  authorizationMethod: number
  createUserName: string
  createTime: string
  longitude: string
  latitude: string
  userName: string
  userType: number
  userTypeName: string
  userOrgName: string
  userBuildingName: string
  userHouseName: string
  userMobile: string
  userPhoto: string
  userCertificateCode: string
  gender: number
  userSystemId: number
  userSystemForm: string
  openingMode: number
  authType: number
}
// 查询已授权住户
export const fetchGrantedClientListApi = (params: FetchGrantedListParams) => {
  return GET<{
    total: number
    data: GrantedListType[]
  }>('/platform/accessDevice/clientPage', params)
}
// 查询已授权员工
export const fetchGrantedStaffListApi = (params: FetchGrantedListParams) => {
  return GET<{
    total: number
    data: GrantedListType[]
  }>('/platform/accessDevice/employeePage', params)
}
// 查询已授权临时人员
export const fetchGrantedTemporaryListApi = (params: FetchGrantedListParams) => {
  return GET<{
    total: number
    data: GrantedListType[]
  }>('/platform/accessDevice/temporaryPage', params)
}
// 查询已授权企业员工
export const fetchGrantedEnterpriseStaffListApi = (params: FetchGrantedListParams) => {
  return GET<{
    total: number
    data: GrantedListType[]
  }>('/platform/accessDevice/enterprisePage', params)
}

export type RevokeAuthParams = {
  devId: number
  userId: string
  openingMode: number
  authType: number
}
// 解除授权
export const revokeAuthApi = (params: RevokeAuthParams) => {
  return POST('/platform/accessDevice/revokeAuth', params)
}

export type AccessPwdParams = {
  productId: number
  deviceId: string
  projectId: number
  id: number
}
// 达闼-查看密码
export const fetchAccessPwdApi = (params: AccessPwdParams) => {
  return POST<string>('/platform/accessDevice/getOpenPwd', params, 'json', { __NO_SURVEY__: true })
}
// 达闼-下发密码
export const dispatchAccessPwdApi = (params: AccessPwdParams & { fixPassword: string }) => {
  return POST('/platform/accessDevice/setOpenPwd', params)
}
// 达闼-重置密码
export const dispatchResetAccessPwdApi = (params: AccessPwdParams) => {
  return POST('/platform/accessDevice/clearOpenPwd', params)
}

export type ReqRemoteOpenAccess = {
  deviceId: string
  openModel: number
}
// 设备-开/关
export const remoteOpenAccessApi = (params: ReqRemoteOpenAccess) => {
  return POST('/platform/accessDevice/remoteOpen', params)
}
