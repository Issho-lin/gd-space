/*
 * @Author: linqibin
 * @Date: 2024-10-09 14:11:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-09 15:15:13
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqEnterprisePages = PageType & {
  projectId?: number
  enterpriseName?: string
}

export type ResEnterprisePages = {
  address: string
  areaCode: string
  buildId: number
  createTime: number
  enterpriseName: string
  enterpriseType: string
  floorId: number
  id: number
  joined: boolean
  managerName: string
  projectId: number
  remark: string
  telephone: string
  updateTime: number
}

export const getEnterprisePagesApi = (params: ReqEnterprisePages) => {
  return GET<{ total: number; records: ResEnterprisePages[] }>(
    '/account/enterpriseManagement/page',
    params,
  )
}

export type ReqAddEnterprise = {
  projectId: number
  enterpriseName: string
  managerName: string
  telephone: string
  enterpriseType: number
  joined: boolean
  areaCode: string
  buildId: number
  floorId: number
  address: string
  remark: string
}
export const addEnterpriseApi = (params: ReqAddEnterprise) => {
  return POST('/account/enterpriseManagement/save', params)
}

export type ReqUpdateEnterprise = ReqAddEnterprise & { id: number }
export const updateEnterpriseApi = (params: ReqUpdateEnterprise) => {
  return POST('/account/enterpriseManagement/update', params)
}

export const deleteEnterpriseApi = (params: { id: number }) => {
  return GET('/account/enterpriseManagement/delete', params)
}

export type ResEnterpriseList = {
  id: number
  projectId: number
  projectName: string
  enterpriseId: number
  enterpriseName: string
}
export const getEnterpriseListApi = (params?: { projectId: number }) => {
  return GET<ResEnterpriseList[]>('/account/enterpriseManagement/getEnterpriseList', params)
}
