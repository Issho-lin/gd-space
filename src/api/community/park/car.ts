/*
 * @Author: linqibin
 * @Date: 2022-03-09 12:03:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:30:40
 * @Description: 车辆相关接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, PUT, DELETE } from '@/utils/request'

export type FetchCarListParams = {
  searchKey?: string
}

export type CarListType = {
  id: number
  plate: string
  carBrand: string
  carColour: string
  carOwner: string
  carOwnerMobile: string
  status: number
}
// 车辆列表
export const fetchCarListApi = (params: FetchCarListParams) => {
  return GET<CarListType[]>('/platform/car/list', params)
}

export type FetchCardByUserAndProjectParams = {
  middleUserId: string
  projectId: number
  searchKey?: string
}

export type CarListByUserType = CarListType & { status: number }
// 用户的车辆列表
export const fetchCarListByUserAndProjectApi = (params: FetchCardByUserAndProjectParams) => {
  return GET<CarListByUserType[]>('/platform/car/list/byUserAndProject', params)
}

export type CarInfoType = {
  plate: string
  carBrand: string
  carColour: string
  carOwner: string
  carOwnerMobile: string
  carPicture?: string
  carInsurancePicture?: string
  drivingLicensePicture?: string
  drivingLicenseBackPicture?: string
  passLicensePicture?: string
  passLicenseBackPicture?: string
}

export type AddOrEditCarParams = CarInfoType & {
  middleUserId: string
  parkLotId: string
  id?: number
}
// 新增车辆
export const addCarApi = (params: AddOrEditCarParams) => {
  return POST('/platform/car/add', params)
}

// 删除车辆
export const deleteCarApi = (params: { id: number }) => {
  return DELETE(`/platform/car/remove/${params.id}`)
}

// 编辑车辆
export const editCarApi = (params: AddOrEditCarParams) => {
  return PUT('/platform/car/modify', params)
}
