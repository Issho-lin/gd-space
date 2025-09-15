/*
 * @Author: liuyue
 * @Date: 2023-03-01 08:41:38
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-20 17:14:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ProBuildTreeType = {
  dataId: number
  dataName: string
  dataType: string
  projectId: number
  child: ProBuildTreeType[]
}

/** 获取区域树（项目+楼栋） */
export const fetchProBuildTreeApi = (params?: { projectId?: number; hasFloor?: boolean }) => {
  return GET<ProBuildTreeType[]>('/account/build/proBuildTree', params)
}

export type FetchBindedDevParams = {
  categoryId: string
  subCategoryId?: string
  projectId: number
  buildingId?: number
}
/** 获取楼栋已绑定设备主键Id */
export const fetchBindedDevIdsApi = (params: FetchBindedDevParams) => {
  return GET<number[]>('/platform/common/buildDevice/binding', params)
}

export interface FetchBuildDevListParams extends PageType {
  searchKey?: string
  categoryId: string
  subCategoryId?: string
  projectId: number
  buildingId?: number
}
export type BuildDevListType = {
  /** 数据主键id,(关联保存使用参数id) */
  id: number
  productId: number
  productName: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  projectId: number
  projectName: string
  /** 设备编码（iot平台设备名称） */
  deviceCode: string
  /** 是否已绑定（true已绑定，false未绑定） */
  checked: boolean
}
/** 楼栋关联设备分页查询 */
export const fetchBuildDeviceListApi = (params: FetchBuildDevListParams) => {
  return GET<{
    total: number
    data: BuildDevListType[]
  }>('/platform/common/buildDevice/page', params)
}

export type AddBuildedDevParams = {
  projectId: number
  buildingId: number
  buildingName: string
  categoryId: string
  devIds: number[]
}
/** 楼栋关联设备保存 */
export const addBindedDeviceApi = (params: AddBuildedDevParams) => {
  return POST('/platform/common/buildDevice/add', params)
}
