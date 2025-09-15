/*
 * @Author:liuyue
 * @Date: 2023-07-07 17:08:41
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-18 16:53:09
 * @Description:出入库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

//计划
export type InOutBoundPage = PageType & {
  createByName?: string
  startTime?: string
  endTime?: string
  projectId: number
  operationType: number

  inOutBoundType?: number
  inOutBoundStatus?: number
}

/** 分页查询 */
export const fetchInOutBoundPagesApi = (params: InOutBoundPage) => {
  return GET('/facility/storehouse/inOutBoundRecord/page', params)
}

export type AddInOutBound = {
  id?: number
  operationType: number //,1-入库,2-出库

  employeeCode: string
  employeeId: number
  employeeName: string

  inOutBoundStatus: number //0-草稿,1-待审核,

  inOutBoundType: number
  inOutBoundTypeName: string

  materialAmount: number

  materialList: any[]
  materialTotal: number

  remark?: string

  storehouseId: number
  storehouseCode: string
}

/** 新增/编辑*/
export const addInOutBoundApi = (params: AddInOutBound) => {
  return POST('/facility/storehouse/inOutBoundRecord/saveOrUpdate', params)
}

/** 删除 */
export const deleteInOutBoundApi = (params: { id: number }) => {
  return GET('/facility/storehouse/inOutBoundRecord/delete', params)
}

/** 详情 */
export const fetchInOutBoundDetailApi = (params: { id: number }) => {
  return GET('/facility/storehouse/inOutBoundRecord/queryById', params)
}

/** 审批 */
export const approveInOutBoundApi = (params: { id: number; inOutBoundStatus: number }) => {
  return GET('/facility/storehouse/inOutBoundRecord/approveOperation', params)
}

/** 查询入库仓库 */
export const fetchInBoundStorehouseApi = () => {
  return GET('/facility/storehouse/listByProjects')
}

/** 查询仓库 */
export const fetchStorehouseApi = () => {
  return GET('/facility/storehouse/listByProjectsNoMaterial')
}

//物料
/** 导出导入得模板 */
export const downloadInOutBoundTemplate = () => {
  return GET('/facility/storehouse/inOutBoundRecord/exportExcelTemplate', undefined, 'blob')
}

//导入物料
export const dispatchImportInOutBoundApi = (params: { file: File }) => {
  return POSTFORM('/facility/storehouse/inOutBoundRecord/importExcel', params, 'blob')
}

export type MaterialParams = {
  classificationId?: number
  searchValue?: string
  storehouseId?: number
}

/**出库查询物料库存信息 */
export const fetchOutMaterialListApi = (params: MaterialParams) => {
  return POST('/facility/storehouse/storehouseStockInfo/stockInfoVoList', params, 'json', {
    __NO_SURVEY__: true,
  })
}

/**入库查询物料库存信息 */
export const fetcInMaterialListApi = (params: MaterialParams) => {
  return POST('/facility/storeHouseMaterialInfo/queryByList', params, 'json', { __NO_SURVEY__: true })
}

/** 导出盘点物料模板 */
export const downloadInventoryMaterialTemplateApi = () => {
  return GET('/facility/storehouse/inOutBoundRecord/exportExcelTemplate', {}, 'blob')
}

export type ReqImportInventoryMaterial = {
  file: File
}
export type ResImportInventoryMaterial = {
  successData: {
    materialId: number
    materialCode: string
    materialName: string
    materialClassificationName: string
    materialSpecs: string
    unitOfMeas: number
    unitOfMeasName: string
    brand: string
    stockQty: number
    storeLocation: string
  }[]
  failMessage: string
}

/** 导入盘点物料 */
export const importInventoryMaterialApi = (params: ReqImportInventoryMaterial) => {
  return POSTFORM<ResImportInventoryMaterial>(
    '/facility/storehouse/inOutBoundRecord/importExcel',
    params,
    'blob',
  )
}
