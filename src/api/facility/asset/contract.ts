/*
 * @Author: linqibin
 * @Date: 2023-07-27 14:10:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-27 14:44:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqContractPage = {
  searchKey?: string
}
export type ResContractPage = {
  contractEndDate: string
  contractFiles: string
  contractNumber: string
  contractStartDate: string
  id: number
  supplierId: number
  supplierName: string
  supplierShortName: string
  tenantId: number
}
/** 供应商合同分页查询 */
export const getContractPageApi = (params: ReqContractPage & PageType) => {
  return GET<{
    total: number
    data: ResContractPage[]
  }>('/facility/supplierContract/page', params)
}

export type ReqMsgConfig = {
  daysBeforeExpire: number
  /** 消息提醒时间（格式：mm-dd） */
  messageReminderTime: string
  /** 消息类型（0-到期提醒 1-即将到期提前提醒） */
  messageType: number
  notifierList: {
    businessId: number
    businessType: number
    createId: number
    createTime: string
    employeeCode: string
    employeeId: number
    employeeName: string
    id: number
    projectId: number
    projectName: string
    roleCode: string
    roleId: number
    roleName: string
    selectDimension: number
    tenantId: number
    updateId: number
    updateTime: string
  }[]
}
/** 消息配置 */
export const messageConfigApi = (params: ReqMsgConfig) => {
  return POST('/facility/supplierContract/messageConfig', params)
}

/** 供应商合同导出excel */
export const exportContractApi = (params: ReqContractPage) => {
  return GET('/facility/supplierContract/exportExcel', params, 'blob')
}
