/*
 * @Author:liuyue
 * @Date: 2023-07-05 11:41:31
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-11 09:36:12
 * @Description:仓库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type StashPage = PageType & {
  storehouseName?: string
  createStartTime?: string
  createEndTime?: string
  storehouseType?: number
  mgrType?: number
}

/** 分页查询 */
export const fetchStashPagesApi = (params: StashPage) => {
  return GET('/facility/storehouse/page', params)
}

export type AddStash = {
  id?: number

  projectId: number
  projectName: string
  storehouseName: string
  storehouseCode: string
  isExosystemStorehouse: number
  storehouseType: number
  mgrType: number

  buildingId?: number
  buildingName?: string
  houseId?: number
  houseName?: string
  address?: string
  area?: number
  thresholdRemind?: number
  remark?: string
  employees?: any[]
  roles?: any[]
}
/** 添加或修改 */
export const addStashApi = (params: AddStash) => {
  return POST('/facility/storehouse/save', params)
}

/** 删除 */
export const deleteStashApi = (params: { id: number }) => {
  return GET('/facility/storehouse/delete', params)
}

export type enableThresholdRemind = {
  thresholdRemind?: number
  id?: number
}

/** 启用/停用阀值提醒 */
export const enableThresholdRemindApi = (params: enableThresholdRemind) => {
  return GET('/facility/storehouse/enableThresholdRemind', params)
}

export type ResStash = {
  id: number
  storehouseName: string
  storehouseCode: string
}
/** 根据项目查询仓库 */
export const fetchStashListByProjectApi = (params: { projectId: number }) => {
  return GET<ResStash[]>('/facility/storehouse/listByProjectId', params)
}

export type generateStorehouseCode = {
  projectId: number
  projectName: string
  storehouseName: string
}

/** 获取仓库编码 */
export const generateStorehouseCodeApi = (params: generateStorehouseCode) => {
  return GET('/facility/storehouse/generateStorehouseCode', params)
}
