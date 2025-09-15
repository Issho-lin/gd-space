/*
 * @Author: linqibin
 * @Date: 2023-02-15 15:44:57
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-25 11:03:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM, PUT, DELETE } from '@/utils/request'

/************************ 媒体库开始 *********************************/
export type MediaTypeTreeType = {
  id: number
  typeName: string
  parentId: number
  sort: number
  children: MediaTypeTreeType[]
}
/** 媒体分类查询树形结构 */
export const fetchMediaTypeTreeApi = () => {
  return GET<MediaTypeTreeType[]>('/platform/ibms/mediaInfoPublishType/getTreeList')
}

export type AddMediaTypeParams = {
  typeName: string
  sort: number
  parentId: number
}
/** 媒体库分类添加 */
export const addMediaTypeApi = (params: AddMediaTypeParams) => {
  return POST('/platform/ibms/mediaInfoPublishType/add', params)
}

export type EditMediaTypeParams = { id: number } & AddMediaTypeParams
/** 媒体库分类编辑 */
export const editMediaTypeApi = (params: EditMediaTypeParams) => {
  return POST('/platform/ibms/mediaInfoPublishType/update', params)
}

/** 媒体库分类删除 */
export const deleteMediaTypeApi = (params: { ids: string }) => {
  return GET('/platform/ibms/mediaInfoPublishType/delete', params)
}

export type MediaListParams = {
  mediaName?: string
  projectId?: number
  mediaTypeId?: string
}
export type MediaListType = {
  id: number
  projectId: number
  projectName: string
  mediaName: string
  mediaTypeId: number
  mediaTypeName: string
  mediaInfo: string
  fileUrl: string
  remark: string
  createTime: string
  createId: number
  updateTime: string
  updateId: number
  suffix: string
  imagePath: string
}
/** 媒体内容分页查询 */
export const fetchMediaListApi = (params: MediaListParams & PageType) => {
  return GET<{
    total: number
    data: MediaListType[]
  }>('/platform/ibms/mediaInfoManage/page', params)
}

export type AddMediaParams = {
  projectId: number
  projectName: string
  mediaName: string
  mediaTypeId: number
  mediaInfo: string
  fileUrl: string
  remark: string
}
/** 媒体内容添加 */
export const addMediaApi = (params: AddMediaParams) => {
  return POST('/platform/ibms/mediaInfoManage/add', params)
}

export type EditMediaParams = { id: number } & AddMediaParams
/** 媒体内容编辑 */
export const editMediaApi = (params: EditMediaParams) => {
  return POST('/platform/ibms/mediaInfoManage/update', params)
}

/** 媒体内容删除 */
export const deleteMediaApi = (params: { id: number }) => {
  return GET('/platform/ibms/mediaInfoManage/delete', params)
}

/** 媒体内容附件上传 */
export const uploadMediaApi = (params: { file: File }) => {
  return POSTFORM<string>('/platform/ibms/mediaInfoManage/upload', params)
}

/** 媒体内容附件下载 */
export const downloadMediaApi = (params: { id: number }) => {
  return GET('/platform/ibms/mediaInfoManage/download', params, 'blob')
}
/************************ 媒体库结束 *********************************/

/************************ 实时发布开始 *********************************/
export type PublishMediaParams = {
  projectId: number
  buildIds: number[]
  medialIds: number[]
}
/** 实时发布-发布 */
export const publishMediaApi = (params: PublishMediaParams) => {
  return POST('/platform/ibmsInfo/publish', params)
}
/************************ 实时发布结束 *********************************/

/************************ 发布记录开始 *********************************/
export type FetchPublishRecordParams = {
  pageNum: number
  pageSize: number
  projectId?: number
  searchKey?: string
  mediaTypeId?: number
}

/** 信息发布记录 */
export const fetchPublishRecordApi = (params: FetchPublishRecordParams) => {
  return GET('/platform/ibmsInfo/publishRecord/page', params)
}

export type ExportPublishRecordParams = {
  projectId?: number
  searchKey?: string
  mediaTypeId?: number
}

/** 信息发布记录导出 */
export const exportPublishRecordApi = (params: ExportPublishRecordParams) => {
  return GET('/platform/ibmsInfo/publishRecord/export', params, 'blob')
}
/************************ 发布记录结束 *********************************/

/************************ 发布计划开始 *********************************/
export type FetchPublishPlanParams = {
  pageNum: number
  pageSize: number
  projectId?: number
  searchKey?: string
}

/** 列表 */
export const fetchPublishPlanApi = (params: FetchPublishPlanParams) => {
  return GET('/platform/ibmsInfo/publishPlan/page', params)
}

export type AddPublishPlanParams = {
  projectId: number
  projectName: string
  planName: string
  planType: number
  startTimeVal: string
  startTimeType: number
  endTimeVal?: string
  endTimeType?: number
  buildingId: number
  mediaId: number
  remarks?: string
}
/** 新增 */
export const addPublishPlanApi = (params: AddPublishPlanParams) => {
  return POST('/platform/ibmsInfo/publishPlan/save', params)
}

export type ModifyPublishPlanParams = {
  projectId: number
  projectName: string
  id: number
  planName: string
  planType: number
  startTimeVal: string
  startTimeType: number
  endTimeVal?: string
  endTimeType?: number
  buildingId: number
  mediaId: number
  remarks?: string
}
/** 编辑 */
export const modifyPublishPlanApi = (params: ModifyPublishPlanParams) => {
  return PUT('/platform/ibmsInfo/publishPlan/modify', params)
}

export type EnablePublishPlanParams = {
  id: number
  enableStatus: number //0禁用，1启用
}
/** 启动控制 */
export const enablePublishPlanApi = (params: EnablePublishPlanParams) => {
  return PUT('/platform/ibmsInfo/publishPlan/enableStatus', params)
}

export type DelPublishPlanParams = {
  id: number
}
/** 删除 */
export const delPublishPlanApi = (params: DelPublishPlanParams) => {
  return DELETE(`/platform/ibmsInfo/publishPlan/del/${params.id}`)
}
/************************ 发布计划结束 *********************************/

export interface FetchBgDeviceListParams {
  projectId: number
  searchKey?: string
  pageSize?: number
  pageNum?: number
  dataId: number
  dataType: string
}

/** 信息发布-设备列表查询 */
export const fetchBgDeviceListApi = (params: FetchBgDeviceListParams) => {
  return GET('/platform/ibmsInfo/delivery/page', params)
}

export type ReqRemoteOpenDevice = {
  deviceId: string
  openModel: number
}
// 设备-开/关
export const remoteOpenDeviceApi = (params: ReqRemoteOpenDevice) => {
  return POST('/platform/ibmsInfo/remoteOpen', params)
}

export type ReqMediaPropertyPages = PageType & {
  projectId?: number
  /** 运行状态,1运行;0关闭, */
  runStatus?: number
  searchKey?: string
  /** 数据类型，项目:project,楼栋:build,楼层:floor */
  dataType?: string
  /** 数据Id，(项目，楼栋、楼层) */
  dataId?: number
}
export type ResMediaPropertyPages = {
  id: number
  projectId: number
  projectName: string
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  deviceId: string
  deviceName: string
  deviceCode: string
  deviceStatus: number
  deviceStatusDes: string
  runStatus: number
  runStatusDes: string
  programId: string
  curVol: number
  mediaName: string
  typeName: string
}
export const getMediaPropertyPagesApi = (params: ReqMediaPropertyPages) => {
  return GET<{
    total: number
    data: ResMediaPropertyPages[]
  }>('/platform/ibmsInfo/mediaProperty/page', params)
}

export const getMediaDeviceDetailApi = (params: { deviceId: number }) => {
  return GET<ResMediaPropertyPages>('/platform/ibmsInfo/mediaProperty/getMediaDeviceDetail', params)
}

export type ReqMediaInfoPages = PageType & {
  projectId: number
  searchKey?: string
}
export type ResMediaInfoPages = {
  mediaName: string
  programId: string
  programLength: string
}
export const getMediaInfoPagesApi = (params: ReqMediaInfoPages) => {
  return GET<{
    total: number
    data: ResMediaInfoPages[]
  }>('/platform/ibms/mediaInfoManage/page', params)
}

export type ReqRelease = {
  deviceIds: string[]
  programId: string[]
  programName?: string
  programType?: string
  programLength?: string
}
/** 实时发布 */
export const dispatchReleaseApi = (params: ReqRelease) => {
  return POST('/platform/ibmsInfo/mediaProperty/publish', params)
}

export type ReqBatchCtrlVolume = {
  deviceIds: string[]
  curVol: number
}
/** 设备列表-音量 */
export const batchCtrlVolumeApi = (params: ReqBatchCtrlVolume) => {
  return POST('/platform/ibmsInfo/mediaProperty/setVolume', params)
}

export type ReqBatchCtrlPlay = {
  deviceIds: string[]
  /** 1 播放，0 停止 */
  runStatus: number
}
/** 设备列表-播放/停止 */
export const batchCtrlPlayApi = (params: ReqBatchCtrlPlay) => {
  return POST('/platform/ibmsInfo/mediaProperty/control', params)
}

export type ResDayPlayTypeList = {
  projectId: number
  projectName: string
  dayId: string
  dayName: string
  deviceId: string
  id: number
}
/** 查询日播表list */
export const getDayPlayTypeListApi = () => {
  return GET<ResDayPlayTypeList[]>('/platform/ibms/dayPlayPublish/queryTypeList')
}

export type ReqDayPlayTypePages = PageType & {
  dayName?: string
  projectId?: number
}
export type ResDayPlayTypePages = {
  dayId: string
  dayName: string
}
/** 分页查询日播表 */
export const getDayPlayTypePagesApi = (params: ReqDayPlayTypePages) => {
  return GET<{
    total: number
    records: ResDayPlayTypePages[]
  }>('/platform/ibms/dayPlayPublish/queryDayPlayTypePage', params)
}

export type ReqDayPlayPublishPages = PageType & {
  dayId?: string
}
export type ResDayPlayPublishPages = {
  dayId: string
  programId: string
  programName: string
  programLength: string
  programBegin: string
  programEnd: string
}
/** 分页查询日播表节目 */
export const getDayPlayPublishPagesApi = (params: ReqDayPlayPublishPages) => {
  return GET<{
    total: number
    records: ResDayPlayPublishPages[]
  }>('/platform/ibms/dayPlayPublish/queryDayPlayPublishPage', params)
}

/** 删除日播表 */
export const deleteDayPlayTypeApi = (params: { id: number }) => {
  return POST('/platform/ibmsInfo/mediaProperty/deleteDayPlay', params)
}
