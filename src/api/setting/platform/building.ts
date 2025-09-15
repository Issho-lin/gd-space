/*
 * @Author: linqibin
 * @Date: 2021-12-06 15:24:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:43:59
 * @Description: 楼栋数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type FetchListParams = {
  projectId?: number
  projectCode?: string
  projectName?: string
  buildingCode?: string
  buildingName?: string
  pageNum?: number
  pageSize?: number
}

export type ListType = {
  buildingId: number
  buildingCode: string
  buildingCount: number
  buildingName: string
  projectId: number
  projectCode: string
  projectName: string
  sort: number
  status: number
  remarks: string
  createTime: string
}

export type AddOrUpdateParams = {
  buildingId?: number
  projectId: number
  buildingName: string
}

export type DeleteParams = {
  buildingId: number
}

export const fetchBuildingListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/build/page', params)
}

export const dispatchAddBuildingApi = (params: AddOrUpdateParams) => {
  return POST('/account/build/addBuildInfo', params)
}

export const dispatchUpdateBuildingApi = (params: AddOrUpdateParams) => {
  return POST('/account/build/updateBuildInfo', params)
}

export const dispatchDeleteBuildingApi = (params: DeleteParams) => {
  return POST('/account/build/deleteBuildInfo', params)
}
