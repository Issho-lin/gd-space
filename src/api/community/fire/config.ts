/*
 * @Author: linqibin
 * @Date: 2022-12-20 09:31:05
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-21 14:30:19
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type FireProjectType = {
  id: number
  projectId: number
  supplierId: number
  relatedId: string
  projectName: string
  supplierName: string
  ownerName: string
  createTime: string
  updateTime: string
  createId: number
  updateId: number
  deleteFlag: number
  createUserName: string
}
/**
 * 消防项目
 */
export const fetchFireProjectOptApi = () => {
  return GET<FireProjectType[]>('/platform/fireSupplierProjectRelated/queryFireProjectList')
}
/**
 * 消防项目列表分页查询
 */
export const fetchFireProjectListApi = (params: PageType) => {
  return GET<{
    total: number
    data: FireProjectType[]
  }>('/platform/fireSupplierProjectRelated/page', params)
}

export type AddProjectParams = {
  projectId: number
  projectName: string
  supplierId: number
  supplierName: string
  relatedId: string
  ownerName: string
}
/**
 * 添加项目配置
 */
export const addFireProjectApi = (params: AddProjectParams) => {
  return POST('/platform/fireSupplierProjectRelated/add', params)
}

export type UpdateProjectParams = {
  id: number
  relatedId: string
  ownerName: string
  /**
   * 辑删除（0：未删除，1：删除）：删除时传1过来，修改可以不传
   */
  deleteFlag?: number
}

/**
 * 修改项目配置
 */
export const updateFireProjectApi = (params: UpdateProjectParams) => {
  return POST('/platform/fireSupplierProjectRelated/update', params, 'json', { __NO_SURVEY__: true })
}

export type FireSupplierType = {
  supplierId: number
  supplierCode: string
  supplierName: string
  supplierType: number
  applicationKey: string
  applicationPassword: string
  requestUrl: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
  deleteFlag: number
  tenantId: number
  remark: string
  sign: string
}

/**
 * 查询厂商
 */
export const fetchFireSupplierApi = (params: { projectId: number }) => {
  return GET<FireSupplierType[]>(
    '/platform/fireSupplierProjectRelated/querySupplierByProjectId',
    params,
  )
}
