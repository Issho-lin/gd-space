/*
 * @Author: linqibin
 * @Date: 2023-08-09 09:26:01
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-25 17:32:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqStandardMaterialPages = {
  searchValue?: string
  startDate?: string
  endDate?: string
  projectId: number
}

export type ResStandardMaterialPages = {
  applyNum: number
  applyQty: number
  arrivalTime: string
  brand: string
  materialClassification: number
  materialClassificationName: string
  materialCode: string
  materialId: number
  materialName: string
  materialSpecs: string
  status: number
  unitName: string
  unitOfMeas: string
  stockQty: number
  projectId: number
}

/** 分页查询标准待料列表 */
export const getStandardMaterialPagesApi = (params: ReqStandardMaterialPages & PageType) => {
  return GET<{
    total: number
    data: ResStandardMaterialPages[]
  }>('/facility/storehouseSubscriptionMaterial/standardMaterialListPage', params)
}

export type ResStandardMaterialDetail = ResStandardMaterialPages & {
  subscriptionMaterialList: {
    applicantCode: string
    applicantName: string
    applyQty: number
    arrivalTime: string
    auditStatus: number
    brand: string
    createBy: number
    createByName: string
    createTime: string
    id: number
    isNotifyApplicant: number
    materialClassification: number
    materialCode: string
    materialId: number
    materialName: string
    materialSpecs: string
    price: number
    projectId: number
    remarks: string
    status: number
    subscriptionId: number
    tenantId: number
    type: number
    unitOfMeas: string
    updateBy: number
    updateByName: string
    updateTime: string
  }[]
}

/** 查询标准待料详情 */
export const getStandardMaterialDetailApi = (params: {
  materialId: number
  projectId: number
  status?: number
}) => {
  return GET<ResStandardMaterialDetail>(
    '/facility/storehouseSubscriptionMaterial/getStandardMaterialById',
    params,
  )
}

/** 标准待料-导出excel */
export const exportStandardMaterialApi = (params: ReqStandardMaterialPages) => {
  return GET('/facility/storehouseSubscriptionMaterial/exportExcel', params, 'blob')
}

export type ReqSupplementStandardMaterial = {
  materialId: number
  /** 是否通知申请人（0-通知，1-不通知） */
  isNotifyApplicant: number
  projectId: number
}
/** 标准待料补料 */
export const supplementStandardMaterialApi = (params: ReqSupplementStandardMaterial) => {
  return POST('/facility/storehouseSubscriptionMaterial/repairMaterialByMaterialId', params)
}

export type ReqBatchSupplementStandardMaterial = {
  subscriptionMaterialList: {
    materialId: number
    projectId: number
    // status: number
  }[]
  /** 是否通知申请人（0-通知，1-不通知） */
  isNotifyApplicant: number
  //   projectId: number
}
/** 标准待料批量补料 */
export const batchSupplementStandardMaterialApi = (params: ReqBatchSupplementStandardMaterial) => {
  return POST('/facility/storehouseSubscriptionMaterial/repairMaterialByMaterialIdList', params)
}

export type ReqBatchUpdateArrivalTime = {
  subscriptionMaterialList: {
    materialId: number
    projectId: number
    status: number
  }[]
  arrivalTime: string
  /** 是否通知申请人（0-通知，1-不通知） */
  isNotifyApplicant: number
  //   projectId: number
}
/** 批量修改到货时间 */
export const batchUpdateArrivalTimeApi = (params: ReqBatchUpdateArrivalTime) => {
  return POST('/facility/storehouseSubscriptionMaterial/updateStorehouseOutInfoByIdList', params)
}

/*************************库外****************************/
export type ResOutsideMaterialPages = ResStandardMaterialDetail['subscriptionMaterialList'][0]
/** 查询库外物料列表 */
export const getOutsideMaterialPagesApi = (params: ReqStandardMaterialPages & PageType) => {
  return GET<{
    total: number
    data: ResOutsideMaterialPages[]
  }>('/facility/storehouseSubscriptionMaterial/storehouseOutListByPage', params)
}

/** 导出所有的库外物料信息 */
export const exportOutsideMaterialApi = (params: ReqStandardMaterialPages) => {
  return GET('/facility/storehouseSubscriptionMaterial/exportStorehouseOutInfo', params, 'blob')
}

export type ReqSupplementOutsideMaterial = {
  id: number
  isNotifyApplicant: number
}
/** 库外物料补料 */
export const supplementOutsideMaterialApi = (params: ReqSupplementOutsideMaterial) => {
  return GET('/facility/storehouseSubscriptionMaterial/repairMaterial', params)
}

export type ReqUpdateOutsideMaterialArrivalTime = {
  id: number
  arrivalTime: string
  isNotifyApplicant: number
}
/** 修改库外物料到货时间 */
export const updateOutsideMaterialArrivalTimeApi = (
  params: ReqUpdateOutsideMaterialArrivalTime,
) => {
  return POST('/facility/storehouseSubscriptionMaterial/updateStorehouseOutInfo', params)
}

export type ReqBatchSupplementOutsideMaterial = {
  ids: number[]
  isNotifyApplicant: number
}
/** 库外物料批量补料 */
export const batchSupplementOutsideMaterialApi = (params: ReqBatchSupplementOutsideMaterial) => {
  return POST('/facility/storehouseSubscriptionMaterial/repairMaterialBatch', params)
}

export type ReqBatchUpdateOutsideMaterialArrivalTime = {
  arrivalTime: string
  ids: number[]
  isNotifyApplicant: number
}
/** 库外物料批量改期 */
export const batchUpdateOutsideMaterialArrivalTimeApi = (
  params: ReqBatchUpdateOutsideMaterialArrivalTime,
) => {
  return POST('/facility/storehouseSubscriptionMaterial/updateMaterialArrivalTimeBatch', params)
}
