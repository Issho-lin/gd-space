/*
 * @Author: linqibin
 * @Date: 2021-12-16 11:05:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:38:36
 * @Description: 开放平台厂商管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type FetchListParams = {
  pageNum?: number
  pageSize?: number
  supplierName?: string
}

export type ListType = {
  supplierId: number
  supplierName: string
  supplierType: number
  supplierCode: string
  applicationKey: string
  applicationPassword: string
  applicationChannel: string
  requestUrl: string
  deleteFlag: number
  projectId: string
  projectName: string
}

export type AddOrUpdateParams = {
  supplierId?: number
  supplierCode: string
  supplierType: number
  supplierName: string
  applicationKey: string
  applicationPassword: string
  requestUrl: string
  applicationChannel?: number[]
  remark?: string
}

export type DeleteParams = {
  supplierId: number
}

export const fetchSupplierListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/supplier/page', params)
}

export const dispatchAddSupplierApi = (params: AddOrUpdateParams) => {
  return POST('/platform/supplier/addSupplierInfo', params)
}

export const dispatchUpdateSupplierApi = (params: AddOrUpdateParams) => {
  return POST('/platform/supplier/updateSupplierInfo', params)
}

export const dispatchDeleteSupplierApi = (params: DeleteParams) => {
  return POST('/platform/supplier/deleteSupplierInfo', params)
}
