/*
 * @Author: linqibin
 * @Date: 2021-12-06 18:29:55
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 08:52:25
 * @Description: 房屋数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, POSTFORM } from '@/utils/request'

export type FetchListParams = {
  pageNum?: number
  pageSize?: number
  projectName?: string
  houseName?: string
  houseCode?: string
  buildingName?: string
  buildindId?: number
}

export type ListType = {
  projectId: number
  projectName: string
  buildingId: number
  buildingCode: string
  buildingName: string
  houseId: number
  houseCode: string
  houseName: string
  clientName: string
  clientType: string
  mobile: string
  createTime: string
}

export type AddOrUpdateParams = {
  houseId?: number
  projectId: number
  buildingId: number
  houseType: number
  houseCode?: string
  houseName: string
  houseArea: string
  useStatus: number
  clientName: string
  mobile: string
  clientTypeId: number
  credentialsTypeId: number
  credentials: string
}

export type DeleteParams = {
  houseId: number
}

export type ImportParams = {
  file: File
  projectId?: number
  building?: number
}

export const fetchHouseListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/house/page', params)
}

export const dispatchAddHouseApi = (params: AddOrUpdateParams) => {
  return POST('/account/house/addHouseInfo', params)
}

export const dispatchUpdateHouseApi = (params: AddOrUpdateParams) => {
  return POST('/account/house/updateHouseInfo', params)
}

export const dispatchDeleteHouseApi = (params: DeleteParams) => {
  return POST('/account/house/deleteHouseInfo', params)
}

export const dispatchExportHouseExcelTemplateApi = () => {
  return GET('/account/house/exportExcel', undefined, 'blob')
}

export const dispatchImportHouseExcelApi = (params: ImportParams) => {
  return POSTFORM('/account/house/import', params, 'blob')
}
