/*
 * @Author:liuyue
 * @Date: 2023-07-05 11:41:31
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-17 16:00:11
 * @Description:库存物料
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type MaterielFilter = {
  searchValue?: string
  storehouseId?: number
  projectId?: number
  classificationId?: string
}

export type MaterielPage = PageType & MaterielFilter

/** 分页查询 */
export const fetchMaterielPagesApi = (params: MaterielPage) => {
  return GET('/facility/storehouse/storehouseStockInfo/page', params)
}

// 导出
export const exportMaterielApi = (params: MaterielFilter) => {
  return GET('/facility/storehouse/storehouseStockInfo/export', params, 'blob')
}

// 统计库存物料
export const fetchMaterielStatisticsApi = (params: MaterielFilter) => {
  return GET('/facility/storehouse/storehouseStockInfo/statistics', params)
}

export type UpdateMateriel = {
  lowerThresholdLimit: number
  upperThresholdLimit: number
  id: number
  storeLocation: number
  salesUnitPrice: number
}
/** 修改 */
export const updateMaterielApi = (params: UpdateMateriel) => {
  return POST('/facility/storehouse/storehouseStockInfo/update', params)
}

//查询锁定数量
export const fetchLockNum = (params: { stockId: number }) => {
  return GET('/facility/storehouse/storehouseStockInfo/queryLockNum', params)
}
