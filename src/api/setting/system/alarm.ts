/*
 * @Author: liuyue
 * @Date: 2023-03-23 09:12:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:53:08
 * @Description: 告警类型接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, PUT, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageSize?: number
  pageNum?: number
  id?: number
  categoryId?: number
}

export type AddOrUpdateParams = {
  id?: number
  categoryId: number
  alarmType: number
  remark?: string
  alarmCode?: string
}

export type DeleteParams = {
  id: number
}

//告警类型查询
export const fetchAlarmTypeListApi = (params: FetchListParams) => {
  return GET('/platform/alarmType/page', params)
}

//新增告警类型
export const dispatchAddAlarmTypeApi = (params: AddOrUpdateParams) => {
  return POST('/platform/alarmType/add', params)
}

// 修改告警类型
export const dispatchUpdateAlarmTypeApi = (params: AddOrUpdateParams) => {
  return PUT('/platform/alarmType/modify', params)
}

//删除告警类型
export const dispatchDeleteAlarmTypeApi = (params: DeleteParams) => {
  return DELETE('/platform/alarmType/del', params)
}

//告警类型下拉
export const fetchAlarmTypeOpApi = () => {
  return GET('/platform/alarmType/list')
}
