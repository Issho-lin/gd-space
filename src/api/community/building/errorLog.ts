/*
 * @Author: liuyue
 * @Date: 2022-05-20 15:33:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:22:38
 * @Description: 异常日志
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET } from '@/utils/request'

export type FetchErrorLogNumParams = {
  systemProjectId: number
  date?: string
}

// 异常数量统计
export const FetchErrorLogNum = (params: FetchErrorLogNumParams) => {
  return GET('/platform/exceptionLog/count', params)
}

export type FetchErrorLogPageType = {
  pageNum: number
  pageSize: number
  systemProjectId: number
  date?: string
  searchKey?: string
}

// 异常列表
export const FetchErrorLogPage = (params: FetchErrorLogPageType) => {
  return GET('/platform/exceptionLog/page', params)
}
