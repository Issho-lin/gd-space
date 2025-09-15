/*
 * @Author: linqibin
 * @Date: 2021-12-17 15:16:11
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 08:52:58
 * @Description: 短信管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageSize?: number
  pageNum?: number
  projectName?: string
  msgName?: string
  tradeName?: string
}

export type ListType = {
  id: number
  projectName: string
  msgName: string
  msgTotal: number
  msgUsed: number
  dayLimit: number
  tradeName: string
  createTime: string
}

export type AddOrUpdateParams = {
  id?: number
  projectId: number
  msgName: string
  msgTotal: number
  msgUsed: number
  dayLimit: number
  tradeName: string
}

export type DeleteParams = {
  id: number
}

export const fetchSmsListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/smsCfg/page', params)
}

export const dispatchAddSmsApi = (params: AddOrUpdateParams) => {
  return POST('/account/smsCfg/save', params)
}

export const dispatchUpdateSmsApi = (params: AddOrUpdateParams) => {
  return POST('/account/smsCfg/update', params)
}

export const dispatchDeleteSmsApi = (params: DeleteParams) => {
  return DELETE('/account/smsCfg/delete', params)
}
