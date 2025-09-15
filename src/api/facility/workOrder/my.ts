/*
 * @Author: linqibin
 * @Date: 2023-07-07 11:41:48
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-07 17:06:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'
import type { ResWorkOrderPool } from './pool'

export type ReqMyOrder = {
  projectId?: number
  searchKey?: string
  startTime?: string
  endTime?: string
}

export type ResMyOrderNum = {
  /** 总数 */
  totalNum: number
  /** 我处理的 */
  handledNum: number
  /** 我提交的 */
  submitNum: number
}

/** 我的工单统计 */
export const getMyOrderNumApi = (params: ReqMyOrder) => {
  return GET<ResMyOrderNum>('/facility/workOrderPool/myOrderNum', params)
}

export type ReqWorkOrderPages = PageType &
  ReqMyOrder & {
    /** 我的工单必须，我的工单类型，1：我受理的，2：我提交的 */
    myWorkOrderType?: number
    /** 维修工单必须，维修工单分页标识:1 */
    repairOrderFlag?: number
    /** 维修工单必须，维修工单状态码 */
    businessCode?: string
  }

export type ResWorkOrderPage = ResWorkOrderPool
/** 我的工单-分页查询 */
export const getWorkOrderPagesApi = (params: ReqWorkOrderPages) => {
  return GET<{
    total: number
    data: ResWorkOrderPage[]
  }>('/facility/workOrderPool/myOrderPage', params)
}

/** 我的工单-导出 */
export const exportWorkOrderApi = (params: ReqWorkOrderPages) => {
  return GET('/facility/workOrderPool/exportMyOrderExcel', params, 'blob')
}
