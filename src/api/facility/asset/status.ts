/*
 * @Author: liuyue
 * @Date: 2023-06-14 14:08:30
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-19 12:00:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

/** 资产状态分页查询 */
export type StatusPage = {
  pageSize: number
  pageNum: number
}

export const fetchStatusPageApi = (params: StatusPage) => {
  return GET('/facility/assetStatus/getPage', params)
}

export type AddStatus = {
  assetStatus: string
  statusGroup: string
  enableStatus: number
}
/** 新增资产状态 */
export const AddStatusApi = (params: AddStatus) => {
  return POST('/facility/assetStatus/saveAssetStatus', params)
}

export type UpdataStatus = {
  id: number
  assetStatus: string
  statusGroup: string
  enableStatus: number
}
/** 修改资产状态 */
export const UpdataStatusApi = (params: UpdataStatus) => {
  return POST('/facility/assetStatus/updateAssetStatus', params, 'json', { __NO_SURVEY__: true })
}

export type DeleteStatus = {
  id: number
}
/** 删除资产状态 */
export const DeleteStatusApi = (params: DeleteStatus) => {
  return POST('/facility/assetStatus/deleteAssetStatus', params)
}

/** 查看配置 */
export const fetchStatusConfigApi = (params: { assetStatusId: number }) => {
  return GET('/facility/assetStatusConfig/getAssetStatusConfig', params)
}

export type UpdateStatusConfig = {
  id: number
  isRequired: string
  enableStatus: number
}
/** 更新配置 */
export const UpdateStatusConfigApi = (params: UpdateStatusConfig) => {
  return POST('/facility/assetStatusConfig/updateAssetStatusConfig', params)
}

export type ResAssetStatus = {
  id: string
  number: string
  assetStatus: string
}
/** 获取资产状态列表 */
export const fetchStatusListApi = () => {
  return GET<ResAssetStatus[]>('/facility/assetStatus/getList')
}

export type ResAssetStatusConfig = {
  id: number
  /** 字段类型;ENDTIME-停用截止日期，REMARK-备注 */
  fieldType: string
  /** 是否必填;0-非必填，1-必填 */
  isRequired: number
  /** 启用状态;0-停用，1-启用 */
  enableStatus: number
}
/** 查看配置 */
export const fetchStatusConfigListApi = (params: { assetStatusId: number }) => {
  return GET<ResAssetStatusConfig[]>('/facility/assetStatusConfig/getAssetStatusConfig', params)
}
