/*
 * @Author: linqibin
 * @Date: 2021-12-01 16:58:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:49:10
 * @Description: 区域数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, PUT } from '@/utils/request'

export type ListType = {
  code: string
  name: string
  pcode: string
  status: number
}

export type InvokeParams = {
  code: React.Key[]
  status: number
}

export const fetchRegionListApi = () => {
  return GET<ListType[]>('/account/areas/list')
}

export const dispatchInvokeRegionApi = (params: InvokeParams) => {
  return PUT('/account/areas/changeStatus', params)
}
