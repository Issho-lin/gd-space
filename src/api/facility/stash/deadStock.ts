/*
 * @Author: linqibin
 * @Date: 2023-08-07 09:24:13
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-08 15:32:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqDeadStockPages = {
  searchKey?: string
  projectId?: number
  startTime?: string
  endTime?: string
}

export type ResDeadStockPages = {
  brand: string
  createTime: string
  dueTime: string
  inOutBoundQty: number
  isConsumables: number
  materialClassification: number
  materialClassificationName: string
  materialCode: string
  materialName: string
  materialSpecs: string
  operationType: number
  stagnantPeriod: number
  stagnantTime: string
  stockQty: number
  storeLocation: string
  unitOfMeas: number
}

/** 呆滞品列表 */
export const getDeadStockPagesApi = (params: ReqDeadStockPages & PageType) => {
  return GET<{
    total: number
    data: ResDeadStockPages[]
  }>('/facility/inOutBoundMaterial/stagnantPeriodMaterialPageList', params)
}

/** 呆滞品列表-导出excel */
export const exportDeadStockExcelApi = (params: ReqDeadStockPages) => {
  return POST('/facility/inOutBoundMaterial/stagnantPeriodExportExcel', params, 'blob')
}
