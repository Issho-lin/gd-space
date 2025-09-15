/*
 * @Author:liuyue
 * @Date: 2023-07-05 11:41:31
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-17 17:44:23
 * @Description: 维修领用
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type RepairFilter = {
  workOrderNumber?: string
  storehouseId?: number
  projectId?: number
  applicantName?: string
  startDate?: string
  endDate?: string
}

export type RepairPage = PageType & RepairFilter

/** 分页查询 */
export const fetchRepairPagesApi = (params: RepairPage) => {
  return GET('/facility/storehouse/maintenanceRequisition/page', params)
}

// 导出
export const exportRepairApi = (params: RepairFilter) => {
  return GET('/facility/storehouse/maintenanceRequisition/export', params, 'blob')
}

export type onProcessRepair = {
  id: number
  status: number
}
/** 维修领用审核 */
export const onProcessRepairApi = (params: onProcessRepair) => {
  return POST('/facility/storehouse/maintenanceRequisition/operateProcess', params)
}

//根据id查询查看维修领用详情
export const fetchRepairDetail = (params: { id: number }) => {
  return GET(`/facility/storehouse/maintenanceRequisition/${params.id}`)
}
