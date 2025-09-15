/*
 * @Author: linqibin
 * @Date: 2022-08-05 09:22:10
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-16 11:11:23
 * @Description: 住户审核相关api
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export interface GetClientApproveParams extends PageType {
  searchKey?: string
  projectId?: number
  approveStatus?: number
  approveSource?: number
  startTime?: string
  endTime?: string
}

export type ClientApproveType = {
  id: number
  clientId: number
  clientCode: string
  clientName: string
  clientType: number
  mobile: string
  gender: number
  projectName: string
  projectId: number
  buildName: string
  buildId: number
  roomName: string
  roomId: number
  approveStatus: number
  approveTime: string
  approvePerson: string
  unpassReason: string
  clientPhoto: string
  creator: number
  createTime: string
  creatorName: string
  modifier: string
  updateTime: string
  modifierName: string
  deleteFlag: number
  remark: string
  openId: number
  approveSource: string
  showUserPhoto: string
}
export const fetchClientApproveApi = (params: GetClientApproveParams) => {
  return GET<{
    total: number
    records: ClientApproveType[]
  }>('/account/approve/getClientApprovePage', params)
}

export type ApproveClientParams = {
  approveId: number
  approveStatus: number
  unpassReason: string
}
// 审核
export const approveClientApi = (params: ApproveClientParams) => {
  return POST('/account/approve/operation', params)
}

export type ApproveLogType = {
  id: number
  approveId: number
  clientId: number
  clientCode: string
  clientName: string
  clientType: number
  mobile: string
  approveStatus: number
  approveTime: string
  approvePerson: string
  unpassReason: string
  clientPhoto: string
  remark: string
  gender: number
}
// 审核记录
export const fetchApproveLogApi = (params: { approveId: number }) => {
  return GET<ApproveLogType[]>('/account/clientapprove/queryClientApproveHis', params)
}
