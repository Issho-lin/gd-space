/*
 * @Author: linqibin
 * @Date: 2023-08-14 16:05:28
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-14 16:20:39
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqAllotPages = {
  searchKey?: string
  submitStartDate?: string
  submitEndDate?: string
  allocationStartDate?: string
  allocationEndDate?: string
}

export type ResAllotPages = {
  allocationDate: string
  inStorehouseId: number
  inStorehouseName: string
  materialTotal: number
  outStorehouseId: number
  outStorehouseName: string
  projectId: number
  projectName: string
  isStorekeeper: boolean
  materialList: {
    allocationAmount: number
    allocationQty: number
    applyAllocationQty: number
    brand: string
    materialClassification: number
    materialClassificationName: string
    materialCode: string
    materialId: number
    materialName: string
    materialSpecs: string
    unitName: string
    unitOfMeas: number
    tenantId: number
    id: number
    allocationManageId: number
  }[]
}

/** 分页查询 */
export const getAllotPagesApi = (params: ReqAllotPages) => {
  return GET<{
    total: number
    data: ResAllotPages[]
  }>('/facility/storehouseAllocationManage/page', params)
}

export type ResAllotDetail = ResAllotPages
/** 根据id查询详情信息 */
export const getAllotDetailApi = (params: { id: number }) => {
  return GET<ResAllotDetail>('/facility/storehouseAllocationManage/queryById', params)
}

export type ReqAddAllot = {
  allocationDate: string
  inStorehouseId: number
  materialTotal: number
  outStorehouseId: number
  projectId: number
  projectName: string
  materialList: {
    allocationAmount: number
    allocationQty: number
    applyAllocationQty: number
    materialCode: string
    materialId: number
  }[]
}
/** 添加调拨 */
export const addAllotApi = (params: ReqAddAllot) => {
  return POST('/facility/storehouseAllocationManage/save', params)
}

export type ReqAllotApproval = {
  /** 调拨状态,0-待审核,1-已完成,2-不通过 */
  allocationStatus: number
  id: number
  materialList: {
    allocationAmount: number
    allocationManageId: number
    allocationQty: number
    applyAllocationQty: number
    id: number
    materialCode: string
    materialId: number
    tenantId: number
  }[]
}

/** 调拨管理审批 */
export const allotApprovalApi = (params: ReqAllotApproval) => {
  return POST('/facility/storehouseAllocationManage/approval', params)
}
