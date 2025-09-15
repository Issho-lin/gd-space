/*
 * @Author: liuyue
 * @Date: 2022-04-21 19:13:34
 * @LastEditors: liuyue
 * @LastEditTime: 2022-04-22 09:24:36
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, DELETE } from '@/utils/request'

//查询
export type FetchStandardPageParams = {
  standLevel: number
  parentId?: number
}

export const fetchStandardPageApi = (params: FetchStandardPageParams) => {
  return GET('/platform/videoCheckStandard/standardPage', params)
}

//新增
export type AddStandardParams = {
  standDesc?: string
  standName?: string
  parentId?: number
}

export const dispatchAddStandardApi = (params: AddStandardParams) => {
  return POST('/platform/videoCheckStandard/save', params)
}

//编辑
export type UpdataStandardParams = {
  standDesc?: string
  standName?: string
  id: number
}

export const dispatchUpdataStandardApi = (params: UpdataStandardParams) => {
  return POST('/platform/videoCheckStandard/update', params)
}

//删除
export const deleteStandardApi = (params: { id: number }) => {
  return DELETE(`/platform/videoCheckStandard/delete/${params}`)
}
