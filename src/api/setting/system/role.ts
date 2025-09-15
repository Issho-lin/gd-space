/*
 * @Author: linqibin
 * @Date: 2021-11-29 18:34:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-18 18:39:50
 * @Description: 角色配置接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type FetchListParams = {
  roleName?: string
  pageSize?: number
  pageNum?: number
}

export type FetchAuthProjParams = {
  roleId?: number
  orgIds: number[]
}

export type ListType = {
  roleId: number
  roleCode: string
  roleName: string
  remarks: string
  createTime: string
  creatorName: string
}

export type AuthOrgType = {
  orgId: number
  orgName: string
  orgType: string
  parentId: number
  sort: number
  checked: boolean
  orgLevel: number
  children: AuthOrgType[]
}

export type AuthProjType = {
  projectId: number
  projectName: string
  projectCode: string
  checked: boolean
}

export type AuthResType = {
  resId: number
  resName: string
  resType: string
  parentId: number
  checked: boolean
  sort: number
  children: AuthResType[]
}

export type AddOrUpdateParams = {
  roleName: string
  organIds: string[]
  projectIds?: string[]
  resIds?: string[]
  remarks?: string
  roleId?: number
}

export type FetchAuthResParams = {
  roleId: number
}

export type DeleteParams = {
  roleId: number
}

export const fetchRoleListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/role/page', params)
}

export const fetchRoleAuthResApi = (params?: FetchAuthResParams) => {
  return GET<{
    authOrg: AuthOrgType[]
    authProj: AuthProjType[]
    authRes: AuthResType[]
    appAuthRes: AuthResType[]
  }>('/account/role/authRes', params)
}

export const fetchRoleAuthProjectApi = (params: FetchAuthProjParams) => {
  return GET<{
    authProj: AuthProjType[]
  }>('/account/role/authProj', params)
}

export const dispatchAddRoleApi = (params: AddOrUpdateParams) => {
  return POST('/account/role/save', params)
}

export const dispatchUpdateRoleApi = (params: AddOrUpdateParams) => {
  return POST('/account/role/update', params)
}

export const dispatchDeleteRoleApi = (params: DeleteParams) => {
  return POST('/account/role/delete', params)
}
