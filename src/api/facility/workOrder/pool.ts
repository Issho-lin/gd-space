/*
 * @Author: linqibin
 * @Date: 2023-07-07 09:03:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 14:50:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ReqWorkOrderPoolPages = {
  projectId?: number
  searchKey?: string
  businessCode?: string
  startTime?: string
  endTime?: string
  typeCode?: string
}

export type ResWorkOrderPool = {
  id: number
  projectId: number
  projectName: string
  tenantId: number
  workCode: string
  typeCode: string
  typeName: string
  content: string
  initiator: number
  initiatorName: string
  repairArea: string
  addressDetail: string
  address: string
  /** 起单来源，1:内部,2:客户 */
  orderSource: number
  /** 工单来源,0-web,1-app,2-小程序 */
  source: number
  finishTime: string
  workStatus: number
  createTime: string
  createUser: string
  updateTime: string
  updateUser: string
  procInstId: number
  taskId: number
  currentHandler: string
  repairPerson: string
  initiationTime: string
  businessCode: string
  businessName: string
}
/** 工单池分页 */
export const getWorkOrderPoolPagesApi = (params: ReqWorkOrderPoolPages & PageType) => {
  return GET<{
    total: number
    data: ResWorkOrderPool[]
  }>('/facility/workOrderPool/poolPage', params)
}

export type ReqWorkOrderStatus = {
  typeCode: string
  workflowShow?: number
}

export type ResWorkOrderStatus = {
  id: number
  businessCode: string
  businessName: string
  typeCode: string
  /** 工作流设计是否展示，1 是，0 否 */
  workflowShow: number
}
/** 工单状态 */
export const getWorkOrderStatusApi = (params?: ReqWorkOrderStatus) => {
  return GET<ResWorkOrderStatus[]>('/facility/workOrderBusinessCode/getList', params)
}

export type ResWorkOrderTrack = {
  workOrderTrackInfoVOList: {
    businessCode: string
    businessName: string
    userId: number
    userName: string
    handleDesc: string
    createTime: number
    operate: string
    currentHandler: string
    handleAttachmentList: {
      filePath: string
      fileName: string
    }[]
  }[]
  currentHandler: {
    businessCode: string
    businessName: string
    currentHandler: string
  }
}
/** 查询工单轨迹 */
export const getWorkOrderTrackApi = (params: { id: number }) => {
  return GET<ResWorkOrderTrack>('/facility/workOrderPool/workOrderTrack', params)
}

/** 导出工单池 */
export const exportWorkOrderListApi = (params: ReqWorkOrderPoolPages) => {
  return GET('/facility/workOrderPool/exportOrderPoolExcel', params, 'blob')
}
