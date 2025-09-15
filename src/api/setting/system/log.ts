/*
 * @Author: linqibin
 * @Date: 2021-12-07 15:25:39
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 08:52:45
 * @Description: 操作日志接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET } from '@/utils/request'

export type FetchListParams = {
  pageNum?: number
  pageSize?: number
  startDt?: string
  endDt?: string
  module?: string
  creatorName?: string
  time?: string
}

export type ListType = {
  id: number
  createTime: string
  creator: number
  creatorName: string
  ip: string
  module: string
  remarks: string
  request: string
  response: string
}

export const fetchLogListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/oplog/page', params)
}
