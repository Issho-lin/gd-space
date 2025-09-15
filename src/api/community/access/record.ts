/*
 * @Author: linqibin
 * @Date: 2022-01-20 08:54:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:18:45
 * @Description: 开门记录接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type FetchOpenLogParams = {
  pageNum: number
  pageSize: number
  searchKey?: string
  startTime?: string
  endTime?: string
  projectId?: number
  openType?: number
  userType?: number
}
export type OpenLogType = {
  accessType: number
  accessTypeName: string
  buildName: string
  deviceId: string
  deviceName: string
  logId: number
  openModeName: string
  openStatus: number
  openTime: string
  openType: number
  projectId: number
  projectName: string
  userHouseName: string
  userMobile: string
  userName: string
  userOrgName: string
  userType: number
  userTypeName: string
  faceUrl: string
}
// 查询开门记录
export const fetchOpenLogListApi = (params: FetchOpenLogParams) => {
  return GET<{
    total: number
    data: OpenLogType[]
  }>('/platform/openLog/page', params)
}

/** 开门记录详情 */
export const fetchOpenLogDetailApi = (params: { logId: number }) => {
  return GET<string>('/platform/openLog/detail', params)
}

export type FetchVisitorLogParams = PageType & { userId: number }

export type VisitorLogType = {
  openType: number
  openTime: string
  faceUrl: string
  deviceName: string
  userName: string
  userType: number
  userTypeName: string
  userHouseName: string
  accessType: number
  accessTypeName: string
  userMobile: string
  userOrgName: string
  deviceId: string
  openStatus: number
  buildName: string
}

// 查询访客开门记录
export const fetchVisitorOpenLogApi = (params: FetchVisitorLogParams) => {
  return GET<{
    total: number
    data: VisitorLogType[]
  }>('/platform/openLog/temporaryPage', params)
}

export type FetchInviteLogParams = PageType & {
  projectId?: number
  searchKey?: string
  startTime?: string
  endTime?: string
  personType?: number
}

export type InviteLogType = {
  personName: string
  personPhone: string
  personType: number
  personTypeName?: string
  projectName: string
  userName: string
  createTime: string
  passTime: string
  passType: number
  passTypeName?: string
  personId: number
  userId: string
  gender: number
  certificateType: number
  idCard: string
  faceUrl: string
  passStartTime: string
  passEndTime: string
  projectId: number
  creator: string
  deleteFlag: number
  showFaceUrl: string
  openTime: string
  openType: number
}
// 查询访客邀请记录
export const fetchVisitorInviteLogApi = (params: FetchInviteLogParams) => {
  return GET<{
    total: number
    data: InviteLogType[]
  }>('/platform/temporaryPerson/queryPage', params)
}

export type DownloadInviteLogParams = {
  projectId?: number
  searchKey?: string
  startTime?: string
  endTime?: string
  personType?: string
}
// 导出访客邀请记录
export const downloadVisitorInviteLogApi = (params: DownloadInviteLogParams) => {
  return GET('/platform/temporaryPerson/exportExcel', params, 'blob')
}
