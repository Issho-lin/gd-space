/*
 * @Author: linqibin
 * @Date: 2023-02-09 09:10:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-09 11:01:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST, POSTFORM, DELETE } from '@/utils/request'

export type ParkingOptType = {
  id: number
  code: string
  name: string
  nums: number
  imagePath: string
  parkingLotId: string
}
/** 车场下拉 */
export const fetchParkingOptApi = (params: { projectId: number }) => {
  return GET<ParkingOptType[]>('/platform/common/parkingList', params)
}

/** 车场区域下拉 */
export const fetchParkingAreaOptApi = (params: { parkingId: number }) => {
  return GET<string[]>('/platform/common/areaList', params)
}

export type ExportCarportListParams = {
  projectId?: number
  parkId?: number
  /** 车位状态，1：已使用，2：空闲 */
  parkingPlaceStatus?: number
  /** 车位类型，1：固定车位，2：临时车位 */
  parkingPlaceType?: number
  /** 充电桩车位标志,0不是，1是 */
  isChargingPile?: 0 | 1
}
/** 导出车位 */
export const exportCarportListApi = (params: ExportCarportListParams) => {
  return GET('/platform/ibms/parkingPlace/exportExcel', params, 'blob')
}

/** 下载导入模板 */
export const downloadCarportTemplateApi = () => {
  return GET('/platform/ibms/parkingPlace/export', undefined, 'blob')
}

export type ImportCarportParams = {
  file: File
}
/** 导入车位 */
export const importCarportApi = (params: ImportCarportParams) => {
  return POSTFORM('/platform/ibms/parkingPlace/import', params, 'blob')
}

export type FetchCarportListParams = ExportCarportListParams & PageType
export type CarportListType = {
  /** 车位id */
  id: number
  parkCode: string
  parkName: string
  parkId: number
  projectId: number
  projectName: string
  parkingPlaceType: number
  parkingPlaceTypeName: string
  parkingPlaceStatus: number
  parkingPlaceStatusName: string
  parkingPlaceCode: string
  projectArea: string
  owner: string
  isChargingPile: number
  isChargingPileName: string
  parkingDuration: string
  createId: number
  createUserName: string
  createTime: string
  updateUserId: string
  updateUserName: string
  updateTime: string
}
/** 车位分页 */
export const fetchCarportListApi = (params: FetchCarportListParams) => {
  return GET<{
    total: number
    data: CarportListType[]
  }>('/platform/ibms/parkingPlace/page', params)
}

export type AddCarportParams = {
  parkId: number
  parkName: string
  projectId: number
  projectName: string
  projectArea: string
  parkingPlaceType: number
  parkingPlaceCode: string
  owner: string
}
/** 新增车位 */
export const addCarportApi = (params: AddCarportParams) => {
  return POST('/platform/ibms/parkingPlace/save', params)
}

/** 删除车位 */
export const deleteCarportApi = (params: { id: number }) => {
  return DELETE(`/platform/ibms/parkingPlace/del/${params.id}`)
}
