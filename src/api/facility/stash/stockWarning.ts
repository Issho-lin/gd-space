/*
 * @Author: linqibin
 * @Date: 2024-01-18 11:28:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:14:12
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { GET } from '@/utils/request'

export type ReqStockWarningPages = {
  searchValue?: string
  projectId?: number
  storehouseId?: number
}

export type ResStockWarningPages = {
  materialClassificationName: string
  id: number
  lowerThresholdLimit: number
  materialCode: string
  materialName: string
  materialSpecs: string
  stockQty: number
  thresholdLimit: string
  upperThresholdLimit: number
}

/** 库存预警分页查询 */
export const getStockWarningPagesApi = (params: ReqStockWarningPages & PageType) => {
  return GET<{
    total: number
    data: ResStockWarningPages[]
  }>('/facility/storehouse/storehouseStockInfo/pageWarning', params)
}

/** 导出库存预警物料 */
export const exportStockWarningApi = (params: ReqStockWarningPages) => {
  return GET('/facility/storehouse/storehouseStockInfo/exportWarning', params, 'blob')
}
