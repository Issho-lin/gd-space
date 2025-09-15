/*
 * @Author: linqibin
 * @Date: 2023-12-01 10:37:51
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-04 16:20:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqProjectAreaPages = PageType & {
  searchKey?: string
  projectCode?: string
}

export type ResProjectAreaPages = {
  projectName: string
  projectId: number
  projectCode: string
  areaCode: string
  areaName: string
  createTime: string
  id: number
}

export const getProjectAreaPagesApi = (params: ReqProjectAreaPages) => {
  return GET<{
    total: number
    data: ResProjectAreaPages[]
  }>('/account/projectAreas/page', params)
}

export type ReqProjectAreaList = {
  projectId: number
}
export type ResProjectAreaList = {
  projectCode: string
  areaCode: string
  areaName: string
  createTime: string
}
export const getProjectAreaListApi = (params: ReqProjectAreaList) => {
  return GET<ResProjectAreaList[]>('/account/projectAreas/list', params)
}

export type ReqAddProjectArea = {
  areaName: string
  areaCode: string
  projectId: number
}
export const addProjectAreaApi = (params: ReqAddProjectArea) => {
  return POST('/account/projectAreas/add', params)
}

export type ReqEditProjectArea = {
  id: number
  areaName: string
  projectId: number
}

export const editProjectAreaApi = (params: ReqEditProjectArea) => {
  return POST('/account/projectAreas/update', params)
}

export const deleteProjectAreaApi = (params: { id: number }) => {
  return POST('/account/projectAreas/delete', params)
}
