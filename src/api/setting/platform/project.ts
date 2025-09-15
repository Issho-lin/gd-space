/*
 * @Author: linqibin
 * @Date: 2021-12-01 16:29:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-11 09:26:51
 * @Description: 项目数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, PUT, DELETE } from '@/utils/request'

export type FetchListParams = {
  orgName?: string
  projectCode?: string
  projectName?: string
  status?: number
  pageNum?: number
  pageSize?: number
}

export type ListType = {
  projectId: number
  projectCode: string
  projectName: string
  orgId: number
  orgName: string
  province: string
  city: string
  longitude: string
  latitude: string
  buildingNums: string
  houseNums: string
  status: number
  regionInfo: string
  street: string
  projectType: number
}

export type AddOrUpdateParams = {
  projectId?: number
  orgId: number
  projectName: string
  province: string
  city?: string
  district?: string
  street: string
  longitude?: number
  latitude?: number
}

export type DeleteParams = {
  pId: number
}

export type InvokeParams = {
  projectId: number
  status: number
}

export const fetchProjectListApi = (params?: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/project/page', params)
}

export const dispatchAddProjectApi = (params: AddOrUpdateParams) => {
  return POST('/account/project/add', params)
}

export const dispatchUpdateProjectApi = (params: AddOrUpdateParams) => {
  return PUT('/account/project/modify', params)
}

export const dispatchDeleteProjectApi = (params: DeleteParams) => {
  return DELETE(`/account/project/del/${params.pId}`)
}

export const dispatchInvokeProjectApi = (params: InvokeParams) => {
  return PUT('/account/project/changeStatus', params)
}

export type ProjectEmployeeParams = {
  tenantId: number
  orgId: number
  type?: number
  projectId: number
  searchKey?: string
}

export const fetchProjectEmployeeApi = (params: ProjectEmployeeParams) => {
  return GET('/account/projectEmployee/list', params)
}

export type AddProjectEmployeeParams = {
  authorizeRequestList: any
  projectId: number
  orgId: number
}

export const dispatchAddProjectEmployeeApi = (params: AddProjectEmployeeParams) => {
  return POST('/account/projectEmployee/add', params)
}

export type DeleteProjectEmployeeParams = {
  idList: number[]
}

export const dispatchDeleteProjectEmployeeApi = (params: DeleteProjectEmployeeParams) => {
  return POST('/account/projectEmployee/delete', params)
}

export type ProjectDetailType = {
  projectId: number
  orgId: number
  projectCode: string
  projectName: string
  country: string
  province: string
  provinceCode: string
  city: string
  cityCode: string
  district: string
  districtCode: string
  street: string
  remarks: string
  projectImg: string
  longitude: string
  latitude: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
  status: number
  tenantId: number
  deleteFlag: number
  projectType: number
  projectArea: string
  managerName: string
  telephone: string
}
// 项目详情
export const fetchProjectDetailApi = (params: { projectId: number }) => {
  return GET<ProjectDetailType>('/account/project/detail', params)
}

//周边配套
export type FetchProjectBusinessListParams = {
  projectId: number
  businessName?: string
  constantsValue?: number
  pageNum: number
  pageSize: number
}

export type AddProjectBusinessParams = {
  projectId?: number
  constantsValue: number
  constantsType: string
  projectBusinessRequests: object[]
}

export type UpdateProjectBusinessParams = {
  id: number
  projectId: number
  constantsValue: number
  businessName?: string
  telephone?: string
  address?: string
}

export type DeleteProjectBusinessParams = {
  id: number
}

export const fetchProjectBusinessListApi = (params?: FetchListParams) => {
  return GET<{
    total: number
    data: any[]
  }>('/account/projectBusiness/getProBusPage', params)
}

export const dispatchAddProjectBusinessApi = (params: AddProjectBusinessParams) => {
  return POST('/account/projectBusiness/save', params)
}

export const dispatchUpdateProjectBusinessApi = (params: UpdateProjectBusinessParams) => {
  return POST('/account/projectBusiness/update', params)
}

export const dispatchDeleteProjectBusinessApi = (params: DeleteProjectBusinessParams) => {
  return GET('/account/projectBusiness/delete', params)
}

export const fetchProjectBusinessStaticApi = (params?: { projectId: number }) => {
  return GET('/account/projectBusiness/getProBusStatic', params)
}

export type ResPojectInfo = {
  projectId: number
  orgId: number
  projectCode: string
  projectName: string
  country: string
  province: string
  provinceCode: string
  city: string
  cityCode: string
  district: string
  districtCode: string
  street: string
  remarks: string
  projectImg: string
  longitude: string
  latitude: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
  status: number
  tenantId: number
  deleteFlag: number
  projectType: number
  projectArea: string
  managerName: string
  telephone: string
}
export const getProjectInfoApi = (params: { projectId: number }) => {
  return GET<ResPojectInfo>('/account/project/detail', params)
}
