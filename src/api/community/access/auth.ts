/*
 * @Author: linqibin
 * @Date: 2022-01-17 14:23:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-23 17:47:13
 * @Description: 门禁授权接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, PUT } from '@/utils/request'

export type UserInfoType = {
  userId: string
  userName: string
  userType: number
  userTypeName?: string
  userOrgId: number
  userOrgName: string
  userBuildingName: string
  userHouseName: string
  userMobile: string
  userPhoto: string
  showUserPhoto: string
  userCertificateCode: string
  userCertificateType: number
  clientCertificateTypeName?: string
  gender: number
  genderName?: string
  userSystemId: number
  userSystemForm: string
  remark: string
  createTime: string
  registerType: number
  registerTypeName?: string
}

export const fetchClientInfoApi = (params: { id: number }) => {
  return GET<UserInfoType>('/platform/middleUser/client/info', params)
}

export const fetchStaffInfoApi = (params: { id: number }) => {
  return GET<UserInfoType>('/platform/middleUser/employee/info', params)
}

export const fetchTemporaryInfoApi = (params: { id: number }) => {
  return GET<UserInfoType>('/platform/middleUser/temporary/info', params)
}

export const fetchEnterpriseStaffInfoApi = (params: { id: number }) => {
  return GET<UserInfoType>('/platform/middleUser/enterprise/info', params)
}

export type FetchDeviceParams = {
  userId: string
  pageNum: number
  pageSize: number
  searchKey?: string
}
export type DeviceInfoType = {
  userId: string
  devId: number
  deviceId: string
  deviceName: string
  accessType: number
  accessTypeName: string
  buildId: number
  buildName: string
  openMode: string
  openingMode: number
  openModeName: string
  projectId: number
  validityTime: string
  authorizationMethod: number
  authorizationMethodName?: string
  creator: number
  createUserName: string
  createTime: string
  longitude: string
  latitude: string
  // 1 成功，0 失败
  authStatus: 1 | 0
  // 0 设备授权，1 房间授权
  authType: 1 | 0
}
export const fetchDeviceInfoApi = (params: FetchDeviceParams) => {
  return GET<{
    total: number
    data: DeviceInfoType[]
  }>('/platform/authorize/page', params)
}

export type AddAuthorizeParams = {
  userId?: string
  projectId: number
  buildIds: number[]
  userHouseCode: string[]
  icCardNo: string
  authType?: number
}
export const addAuthorizeApi = (params: AddAuthorizeParams) => {
  return POST('/platform/authorize/add', params)
}

export type AuthorizeParams = {
  userId: string
  devId: number
  // 0 设备授权，1 房间授权
  authType: 1 | 0
  // 开门方式，1 人脸，5 刷卡
  openingMode: number
}
export const deleteAuthorizeApi = (params: AuthorizeParams) => {
  return POST('/platform/authorize/del', params)
}

export const addFaceAuthorizeApi = (params: AuthorizeParams) => {
  return POST('/platform/authorize/add/face', params)
}

export type UserType = 'client' | 'staff' | 'temporary' | 'enterpriseStaff'

export type UploadAuthAvatarParams = {
  userId: string
  userPhoto: string
}
export const uploadAuthAvatarApi = (params: UploadAuthAvatarParams) => {
  return PUT('/platform/middleUser/upload/image', params)
}
