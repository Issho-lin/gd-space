/*
 * @Author: linqibin
 * @Date: 2023-07-05 09:55:52
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-06 15:55:25
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ResWorkOrderType = {
  typeCode: string
  typeName: string
}
/** 查询工单类型 */
export const getWorkOrderTypeListApi = () => {
  return GET<ResWorkOrderType[]>('/facility/workOrderType/getList')
}

export type ReqWorkOrderTypePages = PageType & {
  projectId?: number
  searchKey?: string
}
export type ResWorkOrderTypePages = {
  id: number
  projectId: number
  projectName: string
  procDefId: string
  procDefKey: string
  typeCode: string
  typeName: string
  typeDesc: string
  /** 是否启用 1是；0否 */
  typeStatus: number
  createTime: string
}
/** 分页查询工单类型 */
export const getWorkOrderTypePagesApi = (params: ReqWorkOrderTypePages) => {
  return GET<{
    total: number
    data: ResWorkOrderTypePages[]
  }>('/facility/workTypeDef/getDefPage', params)
}

export type ReqAddWorkOrderType = {
  projectId: number
  projectName: string
  typeCode: string
  typeName: string
  typeDesc: string
  /** 是否启用 1是；0否 */
  typeStatus: number
}
/** 新增工单类型 */
export const addWorkOrderTypeApi = (params: ReqAddWorkOrderType) => {
  return POST('/facility/workTypeDef/saveDef', params)
}

export type ReqUpdateWorkOrderType = {
  id: number
  typeDesc: string
  /** 是否启用 1是；0否 */
  typeStatus: number
}
/** 编辑工单类型 */
export const updateWorkOrderTypeApi = (params: ReqUpdateWorkOrderType) => {
  return POST('/facility/workTypeDef/updateDef', params)
}

export type ReqActiveWorkOrderType = {
  id: number
  typeStatus: number
}
/** 工单类型-启用/禁用 */
export const activeWorkOrderTypeApi = (params: ReqActiveWorkOrderType) => {
  return POST('/facility/workTypeDef/activeDef', params)
}

/** 删除工单类型 */
export const deleteWorkOrderTypeApi = (params: { id: number }) => {
  return POST('/facility/workTypeDef/deleteDef', params)
}
