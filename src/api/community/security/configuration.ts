/*
 * @Author: liuyue
 * @Date: 2022-04-06 15:35:57
 * @LastEditors: liuyue
 * @LastEditTime:  2022-04-06 16:35:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, DELETE, PUT } from '@/utils/request'

export type FetchConfigParams = {
  pageNum: number
  pageSize: number
  searchKey?: string
}

export const fetchAccessProjectConfigApi = (params: FetchConfigParams) => {
  return GET('/platform/videoProjectConfig/page', params)
}

export type ConfigParams = {
  appKey: string
  appSecret: string
  appUrl: string
  projectId: number
  projectCode: string
  projectName: string
  supplierId: number
  productId: number
  tenantId?: number
  id?: number
}

export const dispatchAddConfigApi = (params: ConfigParams) => {
  return POST('/platform/videoProjectConfig/save', params)
}

export const deleteConfigApi = (params: { id: number }) => {
  return DELETE(`/platform/videoProjectConfig/del/${params}`)
}

export const dispatchModifyConfigApi = (params: ConfigParams) => {
  return PUT('/platform/videoProjectConfig/modify', params)
}
