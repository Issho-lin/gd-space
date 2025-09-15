/*
 * @Author: linqibin
 * @Date: 2023-08-08 14:09:15
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 15:22:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ReqExpireMaterialPages = {
  startDate?: string
  endDate?: string
  searchValue?: string
}

export type ResExpireMaterialPages = {
  brand: string
  dueTime: string
  id: number
  inOutBoundQty: string
  materialClassification: number
  materialClassificationName: string
  materialCode: string
  materialName: string
  materialSpecs: string
  residueQty: number
  storeLocation: string
  storehouseId: number
  storehouseName: string
}
/** 到期物料查询 */
export const getExpireMaterialPagesApi = (params: ReqExpireMaterialPages & PageType) => {
  return GET<{
    total: number
    data: ResExpireMaterialPages[]
  }>('/facility/inOutBoundMaterial/expireMaterialList', params)
}

export type ReqExpireMaterialAllList = PageType & {
  classificationId: number
  projectId?: number
  searchValue?: string
  storehouseId: number
}

export type ResExpireMaterialAllList = {
  brand: string
  id: number
  materialClassification: number
  materialClassificationName: string
  materialCode: string
  materialName: string
  materialSpecs: string
  residueQty: number
  stockQty: number
  storeLocation: string
  storehouseId: number
  unitName: string
}
/** 到期物料查询全部物料 */
export const getExpireMaterialAllListApi = (params: ReqExpireMaterialAllList) => {
  return GET<{
    total: number
    data: ResExpireMaterialAllList[]
  }>('/facility/inOutBoundMaterial/expireAllMaterialList', params)
}

/** 导出到期物料 */
export const exportExpireMaterialListApi = (params: ReqExpireMaterialPages) => {
  return GET('/facility/inOutBoundMaterial/expireMaterialListExportExcel', params, 'blob')
}
