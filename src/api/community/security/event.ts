/*
 * @Author: kongchao
 * @Date: 2022-04-18 17:24:42
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-07 15:02:10
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, PUT } from '@/utils/request'

export type FetchEventParams = {
  pageSize: number
  pageNum: number
}

export type ListType = {
  id: number
  deviceId: string
  projectId: number
  projectName: string
  devId: number
  deviceName: string
  eventType: number
  eventDesc: string
  eventStatus: number
  eventTime: string
  handleUserId: null
  handleUserName: null
  handleDesc: null
  videoUrl: null
  videoImage: null
  createTime: string
  creator: null
}

export type EventDetailType = {
  id: number
  projectName: string
  devId: number
  eventType: number
  eventTypeName: string
  eventDesc: string
  eventStatus: number
  eventTime: string
  handleUserName: string
  handleDesc: string
  videoImage: string
  deviceName: string
}

//安防查询分页
export const FetchEventApi = (params: FetchEventParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/videoSecurityEvent/page', params)
}

//安防详情
export const FetchEventDetailApi = (params: { id: number }) => {
  return GET<EventDetailType>('/platform/videoSecurityEvent/detail', params)
}

export type HandleEventParams = {
  id: number
  handleDesc: string
  eventStatus: number
}
// 安防事件处理
export const handleEventApi = (params: HandleEventParams) => {
  return PUT('/platform/videoSecurityEvent/update', params)
}
