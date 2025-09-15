/*
 * @Author: linqibin
 * @Date: 2022-01-20 10:59:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:19:14
 * @Description: 临时人员接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, DELETE } from '@/utils/request'
import dayjs from 'dayjs'
import md5 from 'md5'

export type FetchListParams = {
  pageNum: number
  pageSize: number
  searchKey?: string
}

export type ListType = {
  personId: number
  personName: string
  gender: number
  personPhone: string
  idCard: string
  certificateType: number
  certificateTypeName?: string
  personType: number
  personTypeName?: string
  passStartTime: string
  passEndTime: string
  projectId: number
  projectName: string
  creator: string
  createTime: string
  deleteFlag: number
  showFaceUrl: string
  faceUrl: string
  password: string
}
export const fetchTemporaryListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/temporaryPerson/page', params)
}
export type AddOrUpdateParams = {
  personId?: number
  personName: string
  personPhone: string
  gender: number
  idCard: string
  personType: number
  passStartTime: string
  passEndTime: string
  projectId: number
  projectName: string
}
export const addTemporaryApi = (params: AddOrUpdateParams) => {
  return POST('/platform/temporaryPerson/add', params)
}
export const updateTemporaryApi = (params: AddOrUpdateParams) => {
  return POST('/platform/temporaryPerson/modify', params)
}

export const deleteTemporary = (params: { personId: number }) => {
  return DELETE(`/platform/temporaryPerson/delete/${params.personId}`)
}

export type TempAccessInfoType = {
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
  password: string
}

// 查询已完成访客通行信息
export const fetchTemporaryAccessInfoApi = (params: { personId: number }) => {
  return GET<TempAccessInfoType>('/platform/temporaryPerson/queryAccessInfo', params)
}

export type GetTempInviteInfo = {
  userId?: string
  personId?: number
}

export const fetchTempInviteInfoApi = (params: GetTempInviteInfo) => {
  const random = Math.floor(Math.random() * 1000)
  const timestamp = dayjs().format('YYYYMMDD')
  const key = 'u8gt8542we'
  const sign = md5(`random${random}timestamp${timestamp}key${key}`).toLocaleUpperCase()
  return POST('/platform/wechat/visitor/getTemPerson', params, 'json', { __NO_SURVEY__: true }, {
    random,
    timestamp,
    sign,
  })
}
