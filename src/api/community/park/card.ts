/*
 * @Author: linqibin
 * @Date: 2022-02-24 14:40:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:31:33
 * @Description: 发卡管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, PUT, DELETE } from '@/utils/request'
import type { CarInfoType } from './car'

export interface FetchPackageListParams extends PageType {
  searchKey?: string
}

export type SubsidiaryListType = {
  id: number
  packageId: number
  parkingLotId: string
  parkCode: string
  parkName: string
}

export type PackageListType = {
  id: number
  packageName: string
  projectId: number
  projectName: string
  packageCount: number
  parkNames: string
  packageCycle: number
  packageBase: number
  packagePrice: number
  maxNum: number
  minNum: number
  createId: number
  createUserName: string
  createTime: string
  subsidiaryList: SubsidiaryListType[]
}
// 月卡套餐分页列表
export const fetchPackageListApi = (params: FetchPackageListParams) => {
  return GET<{
    total: number
    data: PackageListType[]
  }>('/platform/package/page', params)
}

export type AddOrUpdatePackageParams = {
  id?: number
  packageName: string
  projectId: number
  projectName: string
  packageCount: number
  parkingLotIds: string
  packageCycle: number
  packageBase: number
  packagePrice: number
  maxNum: number
  minNum: number
}
// 新增月卡套餐
export const addPackageApi = (params: AddOrUpdatePackageParams) => {
  return POST('/platform/package/add', params)
}
// 编辑月卡套餐
export const updatePackageApi = (params: AddOrUpdatePackageParams) => {
  return PUT('/platform/package/modify', params)
}
// 删除月卡套餐
export const deletePackageApi = (params: { id: number }) => {
  return DELETE(`/platform/package/del/${params.id}`)
}

export interface FetchCardListParams extends PageType {
  searchKey?: string
  type: number
  time: string
}

export type LogListType = {
  carPlate: string
  createTime: string
  businessType: number
  startTime: string
  endTime: string
  operatorId: number
  operatorName: string
}

export type CardListType = {
  id: number
  cardId: number
  middleUserId: string
  userMobile: string
  userName: string
  projectName: string
  carId: number
  plate: string
  plateColor: string
  carOwner: string
  carOwnerMobile: string
  carBrand: string
  carColour: string
  packageId: number
  packageName: string
  packageBase: number
  packageCount: number
  packageCycle: number
  packagePrice: number
  minNum: number
  maxNum: number
  startTime: number
  endTime: number
  createUserId: number
  createUserName: string
  createTime: string
  status: number
  logList: LogListType[]
  carPicture: string
  carInsurancePicture: string
  drivingLicenseBackPicture: string
  drivingLicensePicture: string
  passLicenseBackPicture: string
  passLicensePicture: string
  showCarPicture: string
  showCarInsurancePicture: string
  showDrivingLicenseBackPicture: string
  showDrivingLicensePicture: string
  showPassLicenseBackPicture: string
  showPassLicensePicture: string
}
// 月卡分页列表
export const fetchParkCardListApi = (params: FetchCardListParams) => {
  return GET<{
    total: number
    data: CardListType[]
  }>('/platform/card/page', params)
}

export type AddCardParams = {
  middleUserId: string
  carId: number
  packageId: number
  startTime: string
  quantity: string
  payType: string
  cashAmount: number
}
// 新增月卡
export const AddCardApi = (params: AddCardParams) => {
  return POST('/platform/card/add', params)
}

// 月卡详情
export const fetchCardDetailApi = (params: { id: number }) => {
  return GET<CardListType>('/platform/card/one', params)
}

export type PackageOptionsType = {
  id: number
  packageName: string
  packageCount: number
  packageCycle: number
  packageBase: number
  packagePrice: number
  maxNum: number
  minNum: number
}
// 根据项目获取套餐下拉
export const fetchPackageOptionsByProjectApi = (params: { projectId: number }) => {
  return GET<PackageOptionsType[]>('/platform/package/list/byProjectId', params)
}
// 根据车场获取套餐下拉
export const fetchPackageOptionsByParkLotApi = (params: {
  parkingLotId: number
  projectId: number
}) => {
  return GET<PackageOptionsType[]>('/platform/package/list/byParkingLotId', params)
}

export type MiddleUserType = {
  userId: string
  userName: string
  userMobile: string
  gender: number
  genderName?: string
  userOrgName: string
  userBuildingName: string
  userHouseName: string
  userCertificateCode: string
  userCertificateType: number
  userCertificateTypeName?: string
}

// 获取用户信息
export const fetchMiddleUserApi = (params?: { searchKey: string }) => {
  return GET<MiddleUserType[]>('/platform/middleUser/list/byNameOrMobile', params)
}

export type DelayCardParams = {
  cardId: number
  startTime: string
  quantity: number
  payType: number
  cashAmount: string
}

// 月卡延期
export const delayCardApi = (params: DelayCardParams) => {
  return PUT('/platform/card/delay', params)
}

export type ChangeCardParams = {
  cardId: number
  carInfo: CarInfoType
}
// 月卡变更
export const changeCardApi = (param: ChangeCardParams) => {
  return PUT('/platform/card/change', param)
}
// 月卡注销
export const cancelCardApi = (params: { cardId: number }) => {
  return PUT('/platform/card/cancel', params)
}

export type StatisticsParams = {
  type: number
  time: string
  projectId?: number
}
export type StatisticsType = {
  amount: number
  cardCt: number
}

// 月卡收入统计
export const statisticsCardApi = (params: StatisticsParams) => {
  return GET<StatisticsType>('/platform/card/statistics', params)
}

// 同步
export const syncCardInfoApi = (params: { projectId: number }) => {
  return GET('/platform/card/sync/month/info', params)
}
// 单个同步
export const syncOneCardInfoApi = (params: { cardId: number }) => {
  return GET('/platform/card/sync/one/month/info', params)
}
