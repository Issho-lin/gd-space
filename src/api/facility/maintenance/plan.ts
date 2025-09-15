/*
 * @Author: pengli
 * @Date: 2023-07-20 11:41:31
 * @LastEditors: pengli
 * @LastEditTime: 2023-07-20 15:20:56
 * @Description: 保养计划
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqPageParams = PageType & {
  searchKey?: string
  planStatus?: 0 | 1 | 2
}
export type ResPageList = {
  id: number
  planName: string
  planCode: string
  status: 0 | 1
  planStatus: 0 | 1 | 2
  startDate: string
  endDate: string
  assetDeviceRequestList?: {
    assetClassificationId: number
    deviceId: number
    deviceName: string
    deviceNumber: string
  }[]
}
/** 分页查询 */
export const fetchMaintenancePlanPagesApi = (params: ReqPageParams) => {
  return GET<{ total: number; data: ResPageList[] }>('/facility/maintenance/plan/page', params)
}
export type ReqAddOrEditParams = {
  projectId: number
  projectName: string
  planName: string
  expectWorkingHours: number
  period: 1 | 2 | 3 | 4 | 5
  assetClassificationId?: number
  assetClassificationName?: string
  assetClassification?: string
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  isAlways: 0 | 1
  objType: 0 | 1
  assetDeviceRequestList: {
    assetClassificationId: number
    deviceId: number
    deviceName: string
    deviceNumber: string
  }[]
}
/** 添加 */
export const addMaintenancePlanApi = (params: ReqAddOrEditParams) => {
  return POST('/facility/maintenance/plan/save', params)
}
/** 编辑 */
export const editMaintenancePlanApi = (params: ReqAddOrEditParams) => {
  return POST('/facility/maintenance/plan/update', params)
}
/** 删除 */
export const deleteMaintenancePlanApi = (params: { id: number }) => {
  return POST('/facility/maintenance/plan/delete', params)
}
export type ResQueryList = {
  projectId: number
  projectName: string
  planName: string
  expectWorkingHours: number
  period: 1 | 2 | 3 | 4 | 5
  assetClassificationId?: number
  assetClassificationName?: string
  assetClassification?: string
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  isAlways: 0 | 1
  objType: 0 | 1
  assetDeviceRequestList: {
    assetClassificationId: number
    deviceId: number
    deviceName: string
    deviceNumber: string
  }[]
}
/** 查询 */
export const queryMaintenancePlanApi = (params: { id: number }) => {
  return GET<ResQueryList>('/facility/maintenance/plan/maintenancePlanDetails', params)
}
/** 启用关闭 保养计划 */
export const updateMaintenancePlanApi = (params: { id: number; status: number }) => {
  return POST('/facility/maintenance/plan/updateStatus', params)
}
/** 根据项目id，保养周期查询资产分类集合 */
export const queryAssetMaintenancePlanApi = (params: {
  projectId: number
  period: 1 | 2 | 3 | 4 | 5
}) => {
  return GET<number[]>('/facility/maintenance/plan/assetClassificationIdList', params)
}
