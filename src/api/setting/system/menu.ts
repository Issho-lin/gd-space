/*
 * @Author: linqibin
 * @Date: 2021-11-29 15:29:53
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-09 09:17:34
 * @Description: 菜单数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type ListType = {
  resId: number
  parentId: number
  resName: string
  resCode: string
  resUrl: string
  resType: string
  resIcon: string
}

export type FetchListParams = {
  parentId?: number
  resName?: string
  pageSize?: number
  pageNum?: number
  /** 菜单应用客户端,1-web,2-app,3-小程序 */
  menuClient?: number
}

export type InvokeParams = {
  resId: number
  status: number
}

export type FetchDetailParams = {
  resId: number
}

export type ResType = {
  resCode: string
  resName: string
  sort: string
}

export type AddOrUpdateParams = {
  resId: number
  parentId?: number
  resName: string
  sort: string
  resUrl: string
  resCode: string
}

export const fetchMenuTreeApi = () => {
  return GET('/account/res/menuRes')
}

export const fetchMenuListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/res/page', params)
}

export const dispatchAddMenuAPi = (params: AddOrUpdateParams) => {
  return POST('/account/res/save', params)
}

export const dispatchUpdateMenuApi = (params: AddOrUpdateParams) => {
  return POST('/account/res/update', params)
}

export const dispatchInvokeMenuApi = (params: InvokeParams) => {
  return POST('/account/res/active', params)
}

export const fetchMenuDetailApi = (params: FetchDetailParams) => {
  return GET<{
    operate: ResType[]
    tab: ResType[]
    children: any[]
  }>('/account/res/detail', params)
}

export type ResAppMenuTree = {
  resId: number
  parentId: number
  resName: string
  resCode: string
  resUrl: string
  resType: string
  resIcon: string
  children: ResAppMenuTree[]
}
export const getAppMenuTreeApi = (params?: { menuClient: number }) => {
  return GET<ResAppMenuTree[]>('/account/res/appMenuRes', params)
}

export type ReqAddAppMenu = {
  resId: number
  parentId?: number
  resName: string
  sort: string
  resUrl: string
  resCode: string
  isAuth: number
  menuClient: number
}
export const addAppMenuApi = (params: ReqAddAppMenu) => {
  return POST('/account/res/saveAppResource', params)
}
