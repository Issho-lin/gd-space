/*
 * @Author: linqibin
 * @Date: 2024-12-02 14:51:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 17:56:13
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqActivityPage = PageType & {
  projectId?: number
  activityName?: string
  activityStatus?: string
  activityStartTime?: string
  activityEndTime?: string
}

export type ResActivityPage = {
  id: number
  projectName: string
  activityName: string
  activityCode: string
  activityAddress: string
  activityStartTime: string
  activityEndTime: string
  isSignIn: number
  activityImage: string
  activityMethod: string
  activityNotice: string
  isEnroll: number
  personLimit: number
  enrollStartTime: string
  enrollEndTime: string
  isApprove: number
  approvePerson: string
  /** 活动状态 0未开始，1进行中，2结束 */
  activityStatus: number
  /** 发布状态 0已发布 1撤销 */
  publishStatus: number
  projectId: number
  isHotActivity: number
  conditionSet: number
  approvePersonList: { userId: number; userName: string; userPhone: string; type: string }[]
  messageNotice: number
  applicationMessage: number
}

export const getActivityPageApi = (params: ReqActivityPage) => {
  return GET<{ total: number; data: ResActivityPage[] }>('/operation/activity/page', params)
}

export type ReqAddActivity = {
  projectId: number
  projectName: string
  activityName: string
  activityAddress: string
  activityStartTime: string
  activityEndTime: string
  isHotActivity: number
  /** 参与条件设置 0：普通员工，1：企业用户，2：两个都是 */
  conditionSet: number
  isSignIn: number
  activityImage: string
  activityMethod: string
  activityNotice: string
  isEnroll: number
  personLimit: number
  enrollStartTime: string
  enrollEndTime: string
  isApprove: number
  approvePersonList: {
    userId: number
    userName: string
    userPhone: string
    type: string
  }[]
  messageNotice: number
  applicationMessage: number
}
export const addActivityApi = (params: ReqAddActivity) => {
  return POST('/operation/activity/addActivity', params)
}

export type ReqUpdateActivity = ReqAddActivity & { id: number }
export const updateActivityApi = (params: ReqUpdateActivity) => {
  return POST('/operation/activity/updateActivity', params)
}

export type ReqPublishActivity = {
  id: number
  /** 发布活动 0 发布  1撤销 */
  publishStatus: number
}
export const publishActivityApi = (params: ReqPublishActivity) => {
  return GET('/operation/activity/publish', params)
}

export type ReqApproveActivity = {
  enrollId: number
  approveStatus: number
}
export type ResApproveActivity = {
  personName: string
  personPhone: string
  companyName: string
  activityName: string
  enrollId: number
}
export const approveActivityApi = (params: ReqApproveActivity) => {
  return GET<ResApproveActivity[]>('/operation/activity/approve', params)
}

export type ReqEnrollPage = PageType & {
  activityId: number
  approveStatus?: number
  searchKey?: string
  startTime?: string
  endTime?: string
}
export type ResEnrollPage = {
  activityId: number
  activityName: string
  enrollId: number
  personId: number
  personName: string
  personPhone: string
  companyName: string
  approveStatus: number
  remark: string
  createTime: number
  enrollPersonInfoList: any[]
  isApprove: string
}
export const getActivityEnrollPageApi = (params: ReqEnrollPage) => {
  return GET<{ total: number; data: ResEnrollPage[] }>('/operation/activity/enroll/page', params)
}

export type ResEnrollCount = {
  allCount: number
  pendApproveCount: number
  approvedCount: number
  rejectCount: number
  cancelCount: number
}
export const getActivityEnrollCountApi = (params: { activityId: number }) => {
  return GET<ResEnrollCount>('/operation/activity/count', params)
}

export type ResEnrollDetail = {
  activityId: number
  activityName: string
  enrollId: number
  approveStatus: string
  createTime: number
  updateTime: number
  personInfoList: {
    personName: string
    personPhone: string
    companyName: string
    isEnroller: string
    qrCodeInfo: {
      personName: string
      personPhone: string
      companyName: string
      activityName: string
      enrollId: number
    }
  }[]
}
export const getActivityEnrollDetailApi = (params: { enrollId: number }) => {
  return GET<ResEnrollDetail>('/operation/activity/enrollDetail', params)
}

export type ReqActualPage = PageType & {
  activityId: number
  searchKey?: string
  startTime?: string
  endTime?: string
}
export type ResActualPage = {
  activityName: string
  personName: string
  personPhone: string
  writeOffPerson: string
  companyName: string
  createTime: number
}
export const getActivityActualPageApi = (params: ReqActivityPage) => {
  return GET<{ total: number; data: ResActualPage[] }>('/operation/activity/actual', params)
}

export type ReqExport = {
  activityId: number
  searchKey?: string
  startTime?: string
  endTime?: string
}
export const exportActivityEnrollApi = (params: ReqExport) => {
  return GET('/operation/activity/enrollExport', params, 'blob')
}

export const exportActivityActualApi = (params: ReqExport) => {
  return GET('/operation/activity/actualExport', params, 'blob')
}

export type ResActivityCount = {
  allCount: number
  progressCount: number
  pendCount: number
  overCount: number
}
export const getActivityCountApi = (params?: { projectId?: number }) => {
  return GET<ResActivityCount>('/operation/activity/countNum', params)
}
