/*
 * @Author: linqibin
 * @Date: 2021-12-07 17:16:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:50:05
 * @Description: 住户数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, POSTFORM, PUT, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageNum?: number
  pageSize?: number
  projectName?: string
  clientName?: string
  mobile?: string
  buildingName?: string
}

export type ListType = {
  clientId: number
  clientName: number
  clientType: number
  clientNation: string
  clientNationality: string
  clientCode: string
  clientCertificateCode: string
  clientCertificateType: number
  projectId: number
  projectCode: string
  projectName: string
  buildingId: number
  buildingCode: string
  buildingName: string
  houseId: number
  houseCode: string
  houseName: string
  mobile: string
  gender: number
  remark: string
  globalCode: string
  leaseTime: string
  clientPhoto: string
  showImgPath: string
  registerType: number
}

export type AddOrUpdateParams = {
  clientCode?: string
  clientName: string
  clientType: number
  mobile: string
  gender: number
  clientNation: string
  clientCertificateType: number
  clientCertificateCode: string
  projectId: number
  buildingId: number
  houseId: number
  maritalStatus?: number
  occupation?: string
  company?: string
  leaseTime?: string
}

export type DeleteParams = {
  clientCode: string
}

export type ImportParams = {
  file: File
  projectId?: number
  building?: number
}

export const fetchResidentListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/client/page', params)
}

export const dispatchAddResidentApi = (params: AddOrUpdateParams) => {
  return POST('/account/client/add', params)
}

export const dispatchUpdateResidentApi = (params: AddOrUpdateParams) => {
  return PUT('/account/client/modify', params)
}

export const dispatchDeleteResidentApi = (params: DeleteParams) => {
  return DELETE(`/account/client/del/${params.clientCode}`)
}

export const dispatchExportResidentExcelTemplateApi = () => {
  return GET('/account/client/exportExcel', undefined, 'blob')
}

export const dispatchImportResidentExcelApi = (params: ImportParams) => {
  return POSTFORM('/account/client/import', params, 'blob')
}
