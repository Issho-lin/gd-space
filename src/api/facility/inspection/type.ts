/*
 * @Author: pengli
 * @Date: 2023-07-20 11:41:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:58:40
 * @Description: 巡检项
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type employeeType = {
  employeeId: number
  employeeName: string
}
export type roleType = {
  roleId: number
  roleName: string
}
export type ReqHandlerPagesParams = PageType & {
  bussType: number
}
export type ResHandlerPagesList = {
  id: number
  projectId: number
  projectName: string
  dispatchers: string | null
  dispatchersName: string | null
  dispatcherPosts: string | null
  dispatcherPostsName: string | null
  processeds: string | null
  processedsName: string | null
  processedPosts: string | null
  processedPostsName: string | null
  closeReviewers: string | null
  closeReviewersName: string | null
  closeReviewPosts: string | null
  closeReviewPostsName: string | null
}
// 流程处理人 分页
export const fetchInspectionHandlerPagesApi = (params: ReqHandlerPagesParams) => {
  return GET<{ total: number; data: ResHandlerPagesList[] }>(
    '/facility/inspetionTaskProject/page',
    params,
  )
}
export type ReqCreateOrUpdateHandlerParams = {
  projectId: number
  bussType: number
  projectName: string
  processeds?: employeeType[]
  dispatchers?: employeeType[]
  closeReviewers?: employeeType[]
  processedPosts?: roleType[]
  dispatcherPosts?: roleType[]
  closeReviewPosts?: roleType[]
}
// 流程处理人 创建OR编辑
export const createOrUpdateHandlerApi = (params: ReqCreateOrUpdateHandlerParams) => {
  return POST('/facility/inspetionTaskProject/save', params)
}
// 流程处理人 删除
export const deleteHandlerApi = (params: { id: number }) => {
  return GET('/facility/inspetionTaskProject/delete', params)
}

export type ReqTypePagesParams = PageType & {
  businessType: 1 | 2
  bussType: 1 | 2
}
export type ReqTypePagesList = {
  id: number
  businessType: 1 | 2
  bussType: 1 | 2
  typeName: string
}
/** 基础配置 类型项分页 */
export const fetchInspectionTypePagesApi = (params: ReqTypePagesParams) => {
  return GET<{ total: number; data: ReqTypePagesList[] }>('/facility/inspectionType/page', params)
}
export type ReqTypeParams = {
  id?: number
  businessType: 1 | 2
  bussType: 1 | 2
  typeName: string
}
/** 基础配置 类型项 创建Or修改*/
export const createOrUpdateTypeApi = (params: ReqTypeParams) => {
  return POST('/facility/inspectionType/saveOrUpdate', params)
}
/** 基础配置 类型项 删除*/
export const deleteTypeApi = (params: { id: number }) => {
  return POST('/facility/inspectionType/delete', params)
}
export type ResQueryTypeOptions = {
  id: number
  businessType: 1 | 2
  bussType: 1 | 2
  typeName: string
}
export const queryTypeOptions = (params: { bussType: 1 | 2; businessType: 1 | 2 }) => {
  return GET<ResQueryTypeOptions[]>('/facility/inspectionType/getList', params)
}
