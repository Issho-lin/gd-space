/*
 * @Author: linqibin
 * @Date: 2021-12-17 11:46:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:51:38
 * @Description: 装维数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, PUT, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageSize?: number
  pageNum?: number
  workerName?: string
  mobile?: string
  startTime?: string
  endTime?: string
}

export type ListType = {
  workerId: number
  workerCode: string
  workerName: string
  roleId: number
  mobile: string
  projectIds: any
}

export type AddOrUpdateParams = {
  workerId?: string
  workerName: string
  roleId: string
  mobile: string
}

export type AuthProjectParams = {
  workerId: number
  projectIds: number[]
}

export type DeleteParams = {
  workerId: number
}

export const fetchWorkerListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/worker/page', params)
}

export const dispatchAddWorkerApi = (params: AddOrUpdateParams) => {
  return POST('/account/worker/add', params)
}

export const dispatchUpdateWorkerApi = (params: AddOrUpdateParams) => {
  return PUT('/account/worker/modify', params)
}

export const dispatchAuthWorkerProjectApi = (params: AuthProjectParams) => {
  return PUT('/account/worker/changeProject', params)
}

export const dispatchDeleteWorkerApi = (params: DeleteParams) => {
  return DELETE(`/account/worker/del/${params.workerId}`)
}
