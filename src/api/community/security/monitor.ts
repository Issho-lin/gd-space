/*
 * @Author: linqibin
 * @Date: 2022-04-07 17:21:11
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-07 17:06:19
 * @Description: 安防监控api
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type FetchMapEquipmentParams = {
  projectId?: number
}
export type MapEquipmentType = {
  devId: number
  deviceId: string
  productId: number
  deviceName: string
  buildName: string
  longitude: string
  latitude: string
  deviceStatus: number
  categoryId: string
  projectName: string
  projectId: number
  spaceName: string
  isPtzControl: number
}
export type MapDeviceType = {
  buildId: number
  buildName: string
  categoryId: string
  devGroupName: string
  devId: number
  deviceId: string
  deviceName: string
  deviceStatus: number
  focusStatus: number
  houseId: number
  houseName: string
  latitude: string
  longitude: string
  productId: number
  projectId: number
  projectName: string
  spaceName: string
}

export type MapEquipmentTreeType = {
  space: string
  spaceId: number
  projectId?: number
  devices: MapDeviceType[]
  child: MapEquipmentTreeType[]
}
// 地图设备
export const fetchMapEquipmentApi = (params: FetchMapEquipmentParams) => {
  return GET<MapEquipmentTreeType[]>('/platform/videoDevice/mapEquipment', params)
}

export type FetchUserDeviceParams = {
  projectId: number
  searchKey?: string
}
export type DeviceType = {
  devId: number
  deviceId: string
  productId: number
  deviceName: string
  spaceName: string
  longitude: string
  latitude: string
  deviceStatus: number
  devGroupName: string
  // 1-关注，0-未关注
  focusStatus: number
  isPtzControl: number
}
export type GroupDeviceType = {
  groupName: string
  deviceList: DeviceType[]
}

export type UserDeviceType = {
  focusDevice: DeviceType[]
  groupDevice: GroupDeviceType[]
  projectDevice: DeviceType[]
}
// 分屏设备
export const fetchSplitUserDeviceApi = (params: FetchUserDeviceParams) => {
  return GET<UserDeviceType>('/platform/videoFocus/userDevice', params)
}

export type DeviceFocusParams = {
  projectId: number
  devId: number
}
// 重点关注-新增
export const addDeviceFocusApi = (params: DeviceFocusParams) => {
  return POST('/platform/videoFocus/save', params)
}
// 重点关注-取消
export const cancelDeviceFocusApi = (params: DeviceFocusParams) => {
  return POST('/platform/videoFocus/cancel', params)
}

export type EventDataType = {
  devId: number
  eventType: number
  eventDesc: string
  eventTime: string
}
export type AddVideoEventParams = {
  eventImage: File
  eventData: string
}
// 抓图上报
export const addVideoSecurityEventApi = (params: AddVideoEventParams) => {
  return POSTFORM('/platform/videoSecurityEvent/save', params)
}

export type FetchDevDetailParams = {
  devId: number
}
export type DevDetailType = {
  devId: number
  projectName: string
  deviceId: string
  deviceName: string
  buildName: string
  longitude: string
  latitude: string
  deviceStatus: number
  devGroupName: string
  event: {
    eventTypeName: string
    eventDesc: string
    eventTime: string
  }[]
}
// 设备详情
export const fetchVideoDevDetailApi = (params: FetchDevDetailParams) => {
  return GET<DevDetailType>('/platform/videoDevice/detail', params)
}

export type VideoEquipmentType = MapEquipmentType
// 根据项目获取视频设备
export const fetchVideoEquipmentApi = (params: { projectId?: number }) => {
  return GET<VideoEquipmentType[]>('/platform/videoDevice/videoEquipment', params)
}

export type MapEventType = {
  projectId: number
  projectName: string
  eventType: number
  eventTypeName: string
  eventDesc: string
  eventStatus: number
  eventTime: string
  handleUserId: number
  handleUserName: string
  handleDesc: string
  videoUrl: string
  videoImage: string
  createTime: string
  creator: string
  deviceName: string
  devId: number
}
// 实时视频地图top10事件
export const fetchMapEventApi = () => {
  return GET<MapEventType[]>('/platform/videoDevice/mapEvent')
}
