/*
 * @Author: liuyue
 * @Date: 2023-04-23 11:24:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:39:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

//  工单类型
export type workTypePageParams = {
  pageNum: number
  pageSize: number
  businessType: number
  typeName?: string
}

// 分页查询
export const fetchWorkTypePageApi = (params: workTypePageParams) => {
  return POST('/operation/sceneBusinessType/page', params, 'json', { __NO_SURVEY__: true })
}

export type saveWorkTypeParams = {
  id?: number
  typeName: string
  businessType: number
  enableFlag: number
  typeDesc?: string
}

// 新增/编辑
export const saveWorkTypeApi = (params: saveWorkTypeParams) => {
  return POST('/operation/sceneBusinessType/save', params)
}

// 删除
export const deleteWorkTypeApi = (params: { id: number }) => {
  return GET('/operation/sceneBusinessType/remove', params)
}

export type WorkOrderTypeOpt = {
  id: number
  tenantId: number
  typeCode: string
  typeName: string
  businessType: number
  enableFlag: number
  typeDesc: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
}
// 按业务分类查询工单类型
export const fetchWorkOrderTypeOptApi = (params: {
  businessType: 1 | 2 /** 业务分类1工单;2消息 */
}) => {
  return GET<WorkOrderTypeOpt[]>('/operation/sceneBusinessType/queryList', params)
}

export type WorkOrderTempParams = {
  /** 业务分类1工单;2消息 */
  businessType: number
  typeCode?: string
}
export type WorkOrderTemp = {
  id: number
  tenantId: number
  typeId: number
  typeName: string
  tempName: string
  tempContent: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
}
// 根据类别查询工单模板
export const fetchWorkOrderTemplateOptApi = (params: WorkOrderTempParams) => {
  return POST<WorkOrderTemp[]>('/operation/workOrderTemplate/queryListByType', params, 'json', {
    __NO_SURVEY__: true,
  })
}
export type ResWorkOrderTemplate = {
  tempDescription: string
  tempContent: string
  tempName: string
  id: number
}
export type ReqWorkOrderTempParams = {
  /** 业务分类1工单;2消息 */
  businessType: 1 | 2
}
// 查询所有工单模板
export const fetchWorkOrderTemplateAllApi = (params: ReqWorkOrderTempParams) => {
  return GET<ResWorkOrderTemplate[]>('/operation/workOrderTemplate/findAll', params)
}

//工单模板
export type workOrderTemplateParams = {
  pageNum: number
  pageSize: number
  tempName?: string
  businessType: number
}

// 分页查询
export const fetchWorkOrderTemplatePageApi = (params: workOrderTemplateParams) => {
  return GET('/operation/workOrderTemplate/page', params)
}

export type saveWorkOrderTemplateParams = {
  id?: number
  typeName: string
  typeId: number
  tempContent: string
  tempName: string
  businessType: string
}

// 新增/编辑
export const saveWorkOrderTemplateApi = (params: saveWorkOrderTemplateParams) => {
  return POST('/operation/workOrderTemplate/save', params)
}

// 删除
export const deleteWorkOrderTemplateApi = (params: { id: string }) => {
  return GET('/operation/workOrderTemplate/delete', params)
}

// 按业务分类查询工单类型
export const fetchWorkTemplateOptionApi = (params: { businessType: number }) => {
  return GET('/operation/sceneBusinessType/queryList', params)
}

// 按业务分类查询工单类型
export const fetchSceneParameterListApi = () => {
  return GET('/operation/sceneParameterConfig/list')
}

//工单列表
export type workOrderParams = {
  pageNum: number
  pageSize: number
  startDate?: string
  endDate?: string
  searchKey?: string
}

// 分页查询
export const fetchWorkOrderPageApi = (params: workOrderParams) => {
  return GET('/operation/workOrder/page', params)
}

// 删除
export const deleteWorkOrderApi = (params: { id: string }) => {
  return GET('/operation/workOrder/delete', params)
}

// 查看工单详情
export const fetchWorkOrderDetailApi = (params: { id: string }) => {
  return GET('/operation/workOrder/detail', params)
}

export type handleWorkOrderParams = {
  id: string
  handleContent?: string
  handlePic?: string[]
}

// 工单处理
export const handleWorkOrderApi = (params: handleWorkOrderParams) => {
  return POST('/operation/workOrder/handle', params)
}
