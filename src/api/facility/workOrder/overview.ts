/*
 * @Author: linqibin
 * @Date: 2025-04-15 10:26:32
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-16 14:46:10
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ReqAssetDeviceTypeCount = {
  /** 项目ID */
  projectId: number | string
  // /** 开始日期 */
  // startDate: string
  // /** 结束日期 */
  // endDate: string
}

export type ResAssetDeviceTypeCount = {
  /** 分类名称 */
  typeName: string
  /** 分类统计数量 */
  typeCount: number
}

/** 设备资产分类统计 */
export const getAssetDeviceTypeCountApi = (params: ReqAssetDeviceTypeCount) => {
  return GET<ResAssetDeviceTypeCount[]>(
    '/facility/asset/assetDeviceLedger/assetDeviceTypeCount',
    params,
  )
}

export type ReqWorkOrderTypeCount = {
  /** 项目ID */
  projectId: number | string
  /** 开始时间 */
  startTime: string
  /** 结束时间 */
  endTime: string
}

export type ResWorkOrderTypeCount = {
  /** 工单分类名称 */
  typeName: string
  /** 工单分类统计数量 */
  typeCount: number
}

/** 工单类型统计 */
export const getWorkOrderTypeCountApi = (params: ReqWorkOrderTypeCount) => {
  return GET<ResWorkOrderTypeCount[]>('/facility/workOrderPool/workOrderTypeCount', params)
}

export type ReqWorkOrderCount = {
  /** 项目ID */
  projectId: number | string
  /** 开始时间 */
  startTime: string
  /** 结束时间 */
  endTime: string
}

export type ResWorkOrderCount = {
  /** 工单总数 */
  totalWorkOrderCount: number
  /** 已完成数量 */
  completedCount: string
  /** 已完成数量（期限内） */
  completedInTimeCount: number
  /** 已完成数量（逾期） */
  completedOverTimeCount: number
  /** 未完成数量 */
  unfinishedCount: string
  /** 未完成数量（期限内） */
  unfinishedInTimeCount: number
  /** 未完成数量（逾期外） */
  unfinishedOverTimeCount: string
  /** 逾期接收数 */
  overTimeReceiverCount: number
  /** 逾期执行数 */
  overTimeExecCount: number
  /** 逾期审核数 */
  overTimeAuditCount: number
}

/** 工单总览-工单数量统计 */
export const getWorkOrderCountApi = (params: ReqWorkOrderCount) => {
  return GET<ResWorkOrderCount>('/facility/workOrderPool/workOrderCount', params)
}
