/*
 * @Author:liuyue
 * @Date: 2023-07-07 17:08:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-12 15:20:45
 * @Description:物料信息
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type MaterialPage = PageType & {
  searchKey?: string
  classificationIds?: string
}

/** 分页查询 */
export const fetchMaterialPagesApi = (params: MaterialPage) => {
  return GET('/facility/storeHouseMaterialInfo/page', params)
}

export type AddMaterial = {
  brand?: string
  deleteFlag?: number
  id?: number
  isConsumables: number
  materialClassification: number
  materialName: string
  materialSpecs?: string
  replaceCycle?: number
  unitOfMeas: number
  isSpareParts: number
}
/** 添加或修改 */
export const addMaterialApi = (params: AddMaterial) => {
  return POST('/facility/storeHouseMaterialInfo/saveOrUpdate', params)
}

/** 删除 */
export const deleteMaterialApi = (params: { id: number }) => {
  return GET('/facility/storeHouseMaterialInfo/delete', params)
}

/** 导出模板 */
export const downloadMaterialTemplate = () => {
  return GET('/facility/storeHouseMaterialInfo/exportExcelTemplate', undefined, 'blob')
}

//导入
export const dispatchImportMaterialExcelApi = (params: { file: File }) => {
  return POSTFORM('/facility/storeHouseMaterialInfo/importExcel', params, 'blob')
}

export type SearchMaterialParams = {
  searchKey?: string
}

// 导出
export const exportMaterialApi = (params: SearchMaterialParams) => {
  return GET('/facility/storeHouseMaterialInfo/exportExcel', params, 'blob')
}

/** 计量单位列表查询 */
export const fetchunitOpApi = () => {
  return GET('/facility/unitOfMeasurement/queryList')
}

export type ReqMaterialStock = {
  classificationId?: number
  classificationIds?: number[]
  projectId?: number
  searchValue?: string
  storehouseId?: number
}
export type ResMaterialStock = {
  brand: string
  classificationId: number
  classificationName: string
  createBy: string
  createByName: string
  createTime: string
  id: number
  isConsumables: number
  lockQty: number
  lowerThresholdLimit: number
  materialCode: string
  materialId: number
  materialName: string
  materialSpecs: string
  projectId: number
  salesUnitPrice: number
  stockAmount: number
  stockQty: number
  stockUnitPrice: number
  storeLocation: string
  storehouseId: number
  unitOfMeas: number
  updateBy: string
  updateByName: string
  updateTime: string
  upperThresholdLimit: number
  applyQty: number
}
/** 查询物料库存信息 */
export const fetchMaterialStockApi = (params: ReqMaterialStock) => {
  return POST<ResMaterialStock[]>(
    '/facility/storehouse/storehouseStockInfo/stockInfoVoList',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}
