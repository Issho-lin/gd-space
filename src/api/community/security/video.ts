/*
 * @Author: linqibin
 * @Date: 2022-04-07 17:21:19
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 11:31:26
 * @Description: 获取视频资源api
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type EventType = {
  eventType: number
  eventTypeName: string
  eventDesc: string
  eventStatus: number
  eventTime: string
  handleUserName: string
  handleDesc: string
  videoUrl: string
  videoImage: string
  createTime: string
}

export type AliyunLiveType = {
  productCode: string
  token: string
  videoUrl: string
  eventList: EventType[]
  videoPlayPlugin: number
  accessToken?: string
  wsVideoUrl: string
  wsM3u8Url: string
  m3u8Url: string
}

export const fetchAliyunVideoLiveApi = (
  params: { devId: number | string; hasEvent?: boolean },
  config?: any,
) => {
  return GET<AliyunLiveType>('/platform/videoDevice/live', params, 'json', config)
}

export type FetchAliLocalParams = {
  devId: number
  beginTime: string
  endTime: string
}
export type AliyunLocalType = {
  productCode: string
  token: string
  vodUrl: string
  eventList: EventType[]
  videoPlayPlugin: number
  streamId: string
}
export const fetchAliyunVideoLocalApi = (params: FetchAliLocalParams) => {
  return POST<AliyunLocalType>('/platform/videoDevice/localFile', params)
}

export type RecAreaParams = {
  devId: number
  beginTime: string
  endTime: string
}

export type RecAreaType = {
  startTime: string
  endTime: string
  recType: number
}
export const fetchEzuikitHistoryRecAreaApi = (params: RecAreaParams) => {
  return POST<RecAreaType[]>('/platform/videoDevice/getVideoHisTimeList', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqPtzControl = {
  /**
   * 云台控制命令
   * 上：UP
   * 下：DOWN
   * 左：LEFT
   * 右：RIGHT
   * 左上：LEFT_TOP
   * 右上：RIGHT_TOP
   * 左下：LEFT_DOWN
   * 右下：RIGHT_DOWN
   * 变倍+：ZOOM_ADD
   * 变倍-：Z0OM_DEC
   * 调焦+：FOCUS_ADD
   * 调焦-：FOCUS_DEC
   * 光圈+：APERTURE_ADD
   * 光圈-：APERTURE_DEC
   */
  command: string
  devId: number
  speed?: number
  stop?: number
}

export const ptzControlApi = (params: ReqPtzControl) => {
  return POST('/platform/videoDevice/ptzControl', params, 'json', { __NO_SURVEY__: true })
}

export type ReqVideoRand = {
  projectId?: number
  num?: number
}
export type ResVideoRand = {
  devId: number
  deviceId: string
  productId: number
  deviceName: string
  spaceName: string
  longitude: string
  latitude: string
  deviceStatus: number
  categoryId: string
  isPtzControl: number
  projectName: string
}
export const getVideoRandApi = (params: ReqVideoRand) => {
  return GET<ResVideoRand[]>('/platform/videoDevice/videoRand', params)
}

export type ResVideoTalk = {
  token: string
  rtcUrl: string
  rtcsUrl: string
  videoPlayPlugin: number
}
/** 国标语音对讲 */
export const startTalkApi = (params: { devId: number }) => {
  return GET<ResVideoTalk>('/platform/videoDevice/voice', params)
}

export const stopTalkApi = (params: { devId: number }) => {
  return GET('/platform/videoDevice/stopVoice', params)
}

/** 停止播放历史视频 */
export const stopLocalVideoApi = (params: { devId: number; streamId: string }) => {
  return POST('/platform/videoDevice/stopLocalFile', params, 'json', { __NO_SURVEY__: true })
}
