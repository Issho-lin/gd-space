/*
 * @Author: liuyue
 * @Date: 2022-03-16 11:35:57
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-09 16:58:07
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
  return GET('/platform/accessProjectConfig/page', params)
}

export type ConfigParams = {
  projectId: number
  supplierId: number
  productId: number
  appKey: string
  appSecret: string
  appUrl: string
  projectCode: string
  projectName: string
  tenantId?: number
  id?: number
  pictureUrl?: string
}

export const dispatchAddConfigApi = (params: ConfigParams) => {
  return POST('/platform/accessProjectConfig/save', params)
}

export const deleteConfigApi = (params: { id: number }) => {
  return DELETE(`/platform/accessProjectConfig/del/${params}`)
}

export const dispatchModifyConfigApi = (params: ConfigParams) => {
  return PUT('/platform/accessProjectConfig/modify', params)
}
