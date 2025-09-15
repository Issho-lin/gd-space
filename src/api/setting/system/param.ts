/*
 * @Author: linqibin
 * @Date: 2021-12-13 10:59:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:54:27
 * @Description: 参数设置接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageSize?: number
  pageNum?: number
  projectName?: string
}

export type ListType = {
  projectCode: string
  projectName: string
  androidBluetooth: string
  androidWifi: string
  iosBluetooth: string
  doorOpenRecord: number
  passwordValidity: number
  projectId: number
  tenantId: number
}

export type AddOrUpdateParams = {
  projectId: number
  androidBluetooth?: string
  androidWifi?: string
  iosBluetooth?: string
  doorOpenRecord?: number
  passwordValidity?: number
  projectCode?: string
  isEnableRemoteOpen?: number
}

export type DeleteParams = {
  projectId: number
}

export type FetchDetailParams = {
  projectId: number
}

export const fetchParamListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/param/config/page', params)
}

export const dispatchAddParamApi = (params: AddOrUpdateParams) => {
  return POST('/account/param/config/save', params)
}

export const dispatchUpdateParamApi = (params: AddOrUpdateParams) => {
  return POST('/account/param/config/update', params)
}

export const dispatchDeleteParamApi = (params: DeleteParams) => {
  return DELETE('/account/param/config/delete', params)
}

export const fetchParamDetailApi = (params: FetchDetailParams) => {
  return GET('/account/param/config/detail', params)
}
