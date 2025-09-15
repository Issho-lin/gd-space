/*
 * @Author: linqibin
 * @Date: 2021-12-02 11:36:58
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-11 10:17:01
 * @Description: 组织机构接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'
import type { ResOrgType } from '@/api/common'

export type FetchListParams = {
  parentId: number
  orgName?: string
  status?: number
  pageNum?: number
  pageSize?: number
}

export type ListType = {
  orgId: number
  orgName: string
  status: string
  parentName: string
}

export type AddOrUpdateParams = {
  parentId?: number
  orgId?: string
  orgName: string
}

export type InvokeParams = {
  orgId: number
  orgName: string
  status: number
}

export const fetchOrgListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/org/getPageOrgInfo', params)
}

export const dispatchAddOrgApi = (params: AddOrUpdateParams) => {
  return POST('/account/org/addOrgInfo', params)
}

export const dispatchUpdateOrgApi = (params: AddOrUpdateParams) => {
  return POST('/account/org/updateOrgInfo', params)
}

export const dispatchInvokeOrgApi = (params: InvokeParams) => {
  return POST('/account/org/active', params)
}

export const fetchOrgTreeApi = () => {
  return GET<ResOrgType[]>('/account/org/orgTree')
}

export type ResOrgInfo = {
  parentName: string
  orgId: number
  parentId: number
  orgName: string
  orgCode: string
  status: number
  fullId: string
  remarks: string
  sort: number
  orgLevel: number
  orgType: string
  tenantId: number
  children: any
  createTime: string
  companyName: string
  companyLogo: string
  secondCompanyLogo: string
  webTabName: string
  webTabIcon: string
  imagePath: string
}
export const getOrgInfoApi = (params: { orgId: number }) => {
  return GET<ResOrgInfo>('/account/org/getDetail', params)
}
