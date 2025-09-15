/*
 * @Author: linqibin
 * @Date: 2021-11-29 10:03:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:52:19
 * @Description: 账号管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type InvokeParams = {
  userId: number
  status: number
}

export type FetchListParams = {
  pageSize?: number
  pageNum?: number
  searchKey?: string
}

export type ListType = {
  userId: number
  realName: string
  loginName: string
  status: number
  mobile: string
  lastLoginTime: string
  createTime: string
  roleNames: string
  creatorName: string
}

export type RolesType = {
  roleId: number
  roleName: string
  roleCode: string
}

export type AddOrUpdateParams = {
  userId?: number
  loginName: string
  mobile: string
  roleIds: string
  realName: string
  headPhoto?: string
  email?: string
  validType: number
  validTime: string | null
}

export type FetchDetailParams = {
  userId: number
}

export type DetailType = {
  userId: number
  realName: string
  loginName: string
  headPhoto: string
  imagePath: string
  mobile: string
  email: string
  roleIds: string
  roleNames: string
}

export const fetchAccountListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/gdUser/page', params)
}

export const dispatchAddAccountApi = (params: AddOrUpdateParams) => {
  return POST('/account/gdUser/save', params)
}

export const fetchAccountRolesApi = () => {
  return GET<RolesType[]>('/account/role/changeOrgRoles')
}

export const dispatchUpdateAccountApi = (params: AddOrUpdateParams) => {
  return POST('/account/gdUser/update', params)
}

export const dispatchInvokeAccountApi = (params: InvokeParams) => {
  return POST('/account/gdUser/active', params)
}

export const dispatchResetAccountPassApi = (params: { userId: number }) => {
  return POST('/account/gdUser/resetPass', params)
}

export const fetchAccountDetailApi = (params: FetchDetailParams) => {
  return GET<DetailType>('/account/gdUser/detail', params)
}

export type BasicUserType = {
  userId: number
  userName: string
  mobile: string
}
// 根据组织id获取用户
export const fetchUserByOrgIdsApi = (params: {
  orgIds: string
  /** 逗号分割 */ searchKey?: string
}) => {
  return GET<BasicUserType[]>('/account/gdUser/userByOrgIds', params)
}
