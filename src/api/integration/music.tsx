/*
 * @Author: linqibin
 * @Date: 2023-02-08 15:58:50
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-14 14:56:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export interface FetchBgMusicListParams extends PageType {
  projectId?: number
  searchKey?: string
  /** 故障报警 0未激活;1在线;2离线;3故障 */
  deviceStatus?: number
  /** 运行状态,1运行;0关闭,2告警 */
  runStatus?: number
  dataId?: number
  dataType?: string
}
export type BgMusicListType = {
  id: number
  projectId: number
  projectName: string
  productId: number
  productName: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  deviceStatusDes: string
  runStatus: number
  runStatusDes: string
  position: string
  temp1: string
}
/** 背景音乐查询 */
export const fetchBgMusicListApi = (params: FetchBgMusicListParams) => {
  return GET<{
    total: number
    data: BgMusicListType[]
  }>('/platform/ibmsMusic/page', params)
}

/** 背景音乐导出 */
export const exportBgMusicListApi = (params: FetchBgMusicListParams) => {
  return GET('/platform/ibmsMusic/export', params, 'blob')
}

export type BgMusicSwitchCtrlParams = {
  projectId: number
  controlVal: number
  devIds: number[]
}
/** 启停控制 */
export const bgMisocSwitchCtrlApi = (params: BgMusicSwitchCtrlParams) => {
  return POST('/platform/ibmsMusic/control', params)
}

export type BgMusicVolumeCtrlParams = {
  projectId: number
  volumeVal: number
  devIds: number[]
}
/** 音量控制 */
export const bgMusicVolumeCtrlApi = (params: BgMusicVolumeCtrlParams) => {
  return POST('/platform/ibmsMusic/volume', params)
}

export type ReqMusicInfoPage = {
  projectId?: number
  searchKey?: string
  dirName?: string
  gatewayId: string
  synFile?: number
}
export type ResMusicInfoPage = {
  projectName: string
  dirName: string
  musicName: string
  musicType: number
  musicTime: string
  serverMusicIndex: string
  serverMusicId: string
  createTime: number
}
/** 音乐信息--列表查询 */
export const getMusicInfoPagesApi = (params: ReqMusicInfoPage & PageType) => {
  return GET<{
    data: ResMusicInfoPage[]
    total: number
  }>('/platform/musicInfo/page', params)
}

export const exportMusicInfoApi = (params: ReqMusicInfoPage) => {
  return GET('/platform/musicInfo/exportMusic', params, 'blob')
}

export type ReqMusicDevicePage = {
  projectId?: number
  searchKey?: string
  /** 运行状态,1运行;0关闭,2告警 */
  runStatus?: number
  dataId?: number
  dataType?: string
}

export type ResMusicDevicePage = {
  projectId: number
  projectName: string
  deviceId: string
  deviceName: string
  deviceCode: string
  deviceStatusDes: string
  devTypeName: string
  deviceIp: string
  musicInfo: string
  runStatus: string
  serverMusicId: string
  curVol: number
  /** 播放类型，1单曲播放；2单曲循环；3随机播放；4顺序播放；5列表循环 */
  playModel: number
  musicIds: string
}

/** 音乐设备-列表查询 */
export const getMusicDevicePages = (params: ReqMusicDevicePage & PageType) => {
  return GET<{
    total: number
    data: ResMusicDevicePage[]
  }>('/platform/musicDevice/page', params)
}

export type ReqMusicDir = {
  projectId: number
  gatewayId?: string
}
export const getMusicDirListApi = (params: ReqMusicDir) => {
  return GET<string[]>('/platform/musicInfo/musicDir', params)
}

/** 音乐设备-导出 */
export const exportMusicDeviceApi = (params: ReqMusicDevicePage) => {
  return GET('/platform/musicDevice/exportDevice', params, 'blob')
}

export type ReqMusicDeviceVol = {
  deviceId: string
  volumeVal: number
}
/** 音乐设备--音量设置 */
export const setMusicDeviceVolApi = (params: ReqMusicDeviceVol) => {
  return POST('/platform/musicDevice/setVol', params)
}

export type ReqControlMusicDevice = {
  deviceId: string
  /** 1 开启，0 关闭 */
  controlVal: number
  serverMusicId: string
}
/** 音乐设备--播放控制 */
export const controlMusicDeviceApi = (params: ReqControlMusicDevice) => {
  return POST('/platform/musicDevice/control', params)
}

export type ReqPlayMusicList = {
  deviceId: string
  /** 播放类型，1单曲播放；2单曲循环；3随机播放；4顺序播放；5列表循环 */
  playModel: number
  musicIds: string[]
}
/** 音乐设备-播放音乐列表 */
export const playMusicListApi = (params: ReqPlayMusicList) => {
  return POST('/platform/musicDevice/playMusicList', params)
}

export type ReqBatchPlay = {
  /** 播放模式：1单曲播放；2单曲循环；3随机播放；4顺序播放；5列表循环 */
  playModel: number
  musicIds: string[]
  deviceIds: string[]
}
/** 音乐设备-批量设备播放音乐 */
export const batchPlayMusicApi = (params: ReqBatchPlay) => {
  return POST('/platform/musicDevice/batchPlayMusicList', params)
}

export type ReqBatchPause = {
  deviceIds: string[]
}
/** 音乐设备-批量停止播放 */
export const batchPauseMusicApi = (params: ReqBatchPause) => {
  return POST('/platform/musicDevice/batchStopPlay', params)
}

export type ReqBatchSetVol = {
  volumeVal: number
  deviceIds: string[]
}
/** 音乐设备-批量设置音量 */
export const batchSetVolApi = (params: ReqBatchSetVol) => {
  return POST('/platform/musicDevice/batchSetVol', params)
}

export type ReqMusicProduct = {
  projectId: number
  subCategoryId: string
}
export type ResMusicProduct = {
  gatewayId: string
  productId: number
  productCode: string
  productName: string
}
/** 音乐产品 */
export const getMusicProductListApi = (params: ReqMusicProduct) => {
  return GET<ResMusicProduct[]>('/platform/gatewayDevice/getGateWayIdProduct', params)
}
