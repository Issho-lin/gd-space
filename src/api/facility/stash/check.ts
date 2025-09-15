/*
 * @Author:liuyue
 * @Date: 2023-07-07 17:08:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-20 14:34:20
 * @Description:盘点管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

//计划
export type InventoryPlanPage = PageType & {
  planName?: string
  createStartTime?: string
  createEndTime?: string
}

/** 分页查询盘点计划 */
export const fetchInventoryPlanPagesApi = (params: InventoryPlanPage) => {
  return GET('/facility/inventoryPlan/page', params)
}

export type AddInventoryPlan = {
  id?: number

  storehouseName: string
  storehouseId: number

  projectId: number
  projectName: string

  planName: string
  inventoryType: number

  startDate: string
  endDate: string

  remark?: string

  checkedByEmployees: [
    {
      employeeId: number
      employeeName: string
    },
  ] //盘点人

  checkedByPosts: [
    {
      roleId: number
      roleName: string
    },
  ] //盘点部门

  assistEmployees: [
    {
      employeeId: number
      employeeName: string
    },
  ] //协助人

  assistPosts: [
    {
      roleId: number
      roleName: string
    },
  ] //协助部门

  approveEmployees: [
    {
      employeeId: number
      employeeName: string
    },
  ] //审批人

  approvePosts: [
    {
      roleId: number
      roleName: string
    },
  ] //审批部门

  inventoryMaterials: any[] //盘点物料
}

/** 新增/编辑盘点计划 */
export const addInventoryPlanApi = (params: AddInventoryPlan) => {
  return POST('/facility/inventoryPlan/save', params)
}

/** 删除盘点计划 */
export const deleteInventoryPlanApi = (params: { id: number }) => {
  return GET('/facility/inventoryPlan/delete', params)
}

/** 启动盘点计划 */
export const startInventoryPlanApi = (params: { id: number }) => {
  return GET('/facility/inventoryPlan/start', params)
}

export type approvalInventoryPlan = {
  id: number
  planApproveStatus: number
}

/** 查询仓库 */
export const fetchStorehouseApi = () => {
  return GET('/facility/storehouse/listByProjectsNoMaterial')
}

/** 审批盘点计划 */
export const approvalInventoryPlanApi = (params: approvalInventoryPlan) => {
  return POST('/facility/inventoryPlan/approval', params)
}

//物料
/** 导出导入得模板 */
export const downloadMaterialTemplate = () => {
  return GET('/facility/storeHouseMaterialInfo/exportExcelTemplate', undefined, 'blob')
}

//导入盘点物料
export const dispatchImportInventoryMaterialApi = (params: {
  storehouseId: number
  file: File
}) => {
  return POSTFORM('/facility/inventoryMaterial/importInventoryMaterial', params, 'blob')
}

export type exportMaterialParams = {
  inventoryPlanId: number
}

// 导出盘点物料
export const exportInventoryMaterialApi = (params: exportMaterialParams) => {
  return GET('/facility/inventoryMaterial/exportInventoryMaterial', params, 'blob')
}

export type InventoryMaterialPage = PageType & {
  inventoryPlanId: number
}

/**分页查询盘点物料 */
export const fetchInventoryMaterialPagesApi = (params: InventoryMaterialPage) => {
  return GET('/facility/inventoryMaterial/page', params)
}

/**不分页查询盘点物料 */
export const fetchInventoryMaterialListApi = (params: { inventoryPlanId: number }) => {
  return GET('/facility/inventoryMaterial/list', params)
}

export type InventoryCheck = {
  id: number
  inventoryMaterials: any[]
}

//盘点功能暂存
export const stagingInventoryCheckApi = (params: InventoryCheck) => {
  return POST('/facility/inventoryPlan/staging', params)
}

//提交盘点计划
export const submitInventoryCheckApi = (params: InventoryCheck) => {
  return POST('/facility/inventoryPlan/submit', params)
}

/** 导出盘点物料模板 */
export const downloadInventoryMaterialTemplateApi = () => {
  return GET('/facility/inventoryMaterial/exportTemplate', {}, 'blob')
}

export type ReqImportInventoryMaterial = {
  file: File
  storehouseId: number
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
    '/facility/inventoryMaterial/importInventoryMaterial',
    params,
    'blob',
  )
}
