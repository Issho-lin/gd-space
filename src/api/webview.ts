/*
 * @Author: linqibin
 * @Date: 2023-10-07 17:03:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-05 15:03:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'
import dayjs from 'dayjs'
import md5 from 'md5'

export const getAppDownloadUrlApi = (params: { appType: string }) => {
  return GET<{ url: string }>('/account/app/version/getByAppType', params)
}

export type ReqSubmitFeedback = {
  content: string
  contact: string
  filePaths: string[]
  username: string
  orgName: string
}
export const submitFeedbackApi = (params: ReqSubmitFeedback) => {
  return POST('/account/app/feedback/submitFeedback', params, 'json', {
    __NO_SURVEY__: true,
    loading: false,
  })
}

export type ResInviteRecords = {
  personName: string
  personPhone: string
  personType: number
  projectName: string
  userName: string
  createTime: string
  passTime: string
  passType: number
  personId: number
  userId: string
  visitorId: string
  gender: number
  certificateType: number
  idCard: string
  faceUrl: string
  passStartTime: string
  passEndTime: string
  projectId: number
  creator: string
  qrCode: string
  deleteFlag: number
  showFaceUrl: string
  fullPhotoPath: string
  openTime: string
  openType: number
  password: string
  userMobile: string
  openDoorType: number
  buildName: string
  buildId: number
}

export const getAccessInfoApi = (params: { personId: number }) => {
  return GET<ResInviteRecords>('/platform/temporaryPerson/queryAccessInfo', params)
}

export type ReqInviteVisitor = {
  buildIds?: number[]
  faceUrl: string
  userId: string
  ownerId: string
  phone: string
  passTime: string[]
  personType: number
  visitorName: string
  projectId: number
  projectName: string
  fromShare: boolean
}
export const inviteVisitorApi = (params: ReqInviteVisitor) => {
  return POST<string>('/platform/accessVisitor/app/inviteVisitor', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqTemPersonInfo = {
  personId?: number
  userId?: string
}
export const getTemPersonInfoApi = (params: ReqTemPersonInfo) => {
  return GET<ResInviteRecords>('/platform/temporaryPerson/getTemPerson', params, 'json', {
    __NO_WARNING__: true,
  })
}

export type ResEnrollInfo = {
  activityId: number
  activityName: string
  enrollId: number
  approveStatus: string
  createTime: number
  activityStartTime: string
  activityEndTime: string
  personInfoList: {
    personName: string
    personPhone: string
    companyName: string
    isEnroller: string
    qrCodeInfo: string
    id: string
  }[]
}

export const getEnrollInfoApi = (params: { enrollId: number }) => {
  const random = Math.floor(Math.random() * 1000)
  const timestamp = dayjs().format('YYYYMMDD')
  const key = 'u8gt8542we'
  const sign = md5(`random${random}timestamp${timestamp}key${key}`).toLocaleUpperCase()
  return GET<ResEnrollInfo>(
    '/operation/wechat/activity/detail',
    params,
    'json',
    {},
    {
      random,
      timestamp,
      sign,
    },
  )
}
