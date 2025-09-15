/*
 * @Author: liuyue
 * @Date: 2024-12-26 14:00:26
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-27 16:35:46
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

//BS案例
export type CaseInfo = {
  id: number
  caseTitle: string
  caseIntroduction: string
  thumbnailUrl: string
  caseAddress: string
  createTime: number
  updateTime: number
}

export type AddOrUpdateCaseParams = {
  caseTitle?: string
  caseIntroduction?: string
  thumbnailUrl?: string
  caseAddress?: string
  id?: number
}

export const fetchListBsCaseApi = (params?: { caseType?: string }) => {
  return GET<CaseInfo[]>('/operation/case/center/listBsCase', params)
}

export const dispatchAddBsCaseApi = (params: AddOrUpdateCaseParams) => {
  return POST('/operation/case/center/addBsCase', params)
}

export const dispatchUpdataBsCaseApi = (params: AddOrUpdateCaseParams) => {
  return POST('/operation/case/center/editBsCase', params)
}

export const deleteBsCaseApi = (params: { id: number }) => {
  return GET('/operation/case/center/deleteBsCase', params)
}

//CS案例
export const fetchListCsCaseApi = (params?: { caseType?: string }) => {
  return GET<CaseInfo[]>('/operation/case/center/listCsCase', params)
}

export const dispatchAddCsCaseApi = (params: AddOrUpdateCaseParams) => {
  return POST('/operation/case/center/addCsCase', params)
}

export const dispatchUpdataCsCaseApi = (params: AddOrUpdateCaseParams) => {
  return POST('/operation/case/center/editCsCase', params)
}

export const deleteCsCaseApi = (params: { id: number }) => {
  return GET('/operation/case/center/deleteCsCase', params)
}

//创建排队记录
export type CreateCsQueueDetailInfo = {
  id: number
  caseId: number
  effective: boolean
}

export const createCsQueueDetailApi = (params: { caseId: number }) => {
  return POST<CreateCsQueueDetailInfo>(
    '/operation/case/center/createCsQueueDetail',
    params,
    undefined,
    { __NO_SURVEY__: true },
  )
}

//查看当前窗口排队情况
export type FindCurrentQueueInfo = {
  id: number
  caseId: number
  createTime: number
  beforeCount: number
  effective: boolean
}

//查看当前窗口排队情况
export const findCurrentQueueApi = (params: { caseId: number; id: number }) => {
  return GET<FindCurrentQueueInfo>('/operation/case/center/findCurrentQueue', params)
}

//取消排队或结束播放
export const cancelQueueApi = (params: { id: number }) => {
  return GET('/operation/case/center/cancelQueue', params)
}
