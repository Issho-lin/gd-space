/*
 * @Author: linqibin
 * @Date: 2021-12-21 15:58:55
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 08:52:42
 * @Description: 接口设置
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type FetchListParams = {
  pageSize?: number
  pageNum?: number
  searchKey?: string
}

export type ListType = {
  id: number
  serviceName: string
  serviceUrl: string
  remarks: string
  reqStatus: number
  reqTotal: number
  errorTotal: number
  lastNormalTime: string
}

export type FetchExceptionLogParams = {
  pageSize?: number
  pageNum?: number
  searchKey?: string
}

export type ExceptionLogType = {
  id: number
  serviceName: string
  serviceUrl: string
  httpStatus: number
  respTime: string
  httpError: string
}

export type TestParams = {
  serviceIds: React.Key[]
}

export type FetchErrorInfoParams = {
  serviceId: number
}

export declare type ErrorInfoType = {
  id: number
  serviceName: string
  serviceUrl: string
  httpStatus: number
  respTime: string
  httpError: string
}

export const fetchInterfaceListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/serCfg/page', params)
}

export const fetchInterfaceExceptionLogApi = (params: FetchExceptionLogParams) => {
  return GET<{
    total: number
    data: ExceptionLogType[]
  }>('/account/serCfg/log/page', params)
}

export const dispatchTestInterfaceApi = (params: TestParams) => {
  return POST('/account/serCfg/testService', params)
}

export const fetchInterfaceErrorInfoApi = (params: FetchErrorInfoParams) => {
  return GET<ErrorInfoType[]>('/account/serCfg/errorInfo', params)
}
