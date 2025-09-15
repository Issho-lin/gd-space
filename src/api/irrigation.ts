/*
 * @Author: linqibin
 * @Date: 2025-06-03 15:47:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-04 10:53:25
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqIrrigationGroupPage = PageType & {
  projectId?: number
  groupName?: string
}

export type ResIrrigationGroupPage = {
  id: number
  projectId: number
  projectName: string
  groupName: string
  strategyId: number
  strategyName: string
  deviceCount: number
  deviceIds: string
  remark: string
  creator: number
  modifier: number
  createTime: string
  updateTime: string
}

export const getIrrigationGroupPageApi = (params: ReqIrrigationGroupPage) => {
  return GET<{ total: number; data: ResIrrigationGroupPage[] }>(
    '/platform/irrigationGroup/page',
    params,
  )
}

export type ReqAddOrEditIrrigationGroup = {
  projectId: number
  projectName: string
  groupName: string
  remark: string
  deviceIds: number[]
  id?: number
}
export const addIrrigationGroupApi = (params: ReqAddOrEditIrrigationGroup) => {
  return POST('/platform/irrigationGroup/addGroup', params)
}

export const editIrrigationGroupApi = (params: ReqAddOrEditIrrigationGroup) => {
  return POST('/platform/irrigationGroup/editGroup', params)
}

export type ReqBindIrrigationStrategy = {
  id: number
  strategyId: number
}
export const bindIrrigationStrategyApi = (params: ReqBindIrrigationStrategy) => {
  return POST('/platform/irrigationGroup/bindStrategyId', params)
}

export const unBindIrrigationStrategyApi = (params: { id: number }) => {
  return POST('/platform/irrigationGroup/unBindStrategyId', params)
}

export const deleteIrrigationGroupApi = (params: { id: number }) => {
  return GET('/platform/irrigationGroup/deleteGroup', params)
}

export type ReqIrrigationStrategy = PageType & {
  strategyName?: string
  projectId?: number
}
export type ResIrrigationStrategy = {
  id: number
  strategyName: string
  projectId: number
  controlNum: number
  bindStatus: number
  remark: string
  strategyContent: string
  creator: number
  modifier: number
  createTime: string
  updateTime: string
  xxljobIds: string
}
export const getiIrrigationStrategyListApi = (params: ReqIrrigationStrategy) => {
  return GET<{ total: number; data: ResIrrigationStrategy[] }>(
    '/platform/irrigationStrategy/page',
    params,
  )
}

export type ReqAddIrrigationStrategy = {
  strategyName: string
  strategyContent: string
  projectId: number
  remark: string
}
export const addIrrigationStrategyApi = (params: ReqAddIrrigationStrategy) => {
  return POST('/platform/irrigationStrategy/addStrategy', params)
}

export type ReqEditIrrigationStrategy = ReqAddIrrigationStrategy & {
  id: number
}
export const editIrrigationStrategyApi = (params: ReqEditIrrigationStrategy) => {
  return POST('/platform/irrigationStrategy/editStrategy', params)
}

export const deleteIrrigationStrategyApi = (params: { id: number }) => {
  return GET('/platform/irrigationStrategy/deleteStrategy', params)
}

export type ResStrategy = {
  id: number
  strategyName: string
  projectId: number
  strategyContent: string
}
export const getIrrigationStrategyByGroupIdApi = (params: { groupId: number }) => {
  return GET<ResStrategy>('/platform/irrigationStrategy/getList', params)
}
