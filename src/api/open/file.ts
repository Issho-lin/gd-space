/*
 * @Author: linqibin
 * @Date: 2022-07-07 08:37:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:35:04
 * @Description: 文件管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

const ReqExtraConfig = {
  __NO_SURVEY__: true,
  loading: false,
}
export interface FetchFileRecordParams extends PageType {
  startTime?: string
  endTime?: string
  searchName?: string
  orgIds?: number[]
  order?: string
  sort?: string
}

export type FileRecordType = {
  fileId: number
  fileUrl: string
  fileName: string
  createUserName: string
  orgName: string
}
// 文件列表
export const fetchFileRecordApi = (params: FetchFileRecordParams) => {
  return POST<{
    total: number
    data: FileRecordType[]
  }>('/filemgr/fileRecord/page', params, 'json', { __NO_SURVEY__: true })
}

// 文档下载
export const downloadFileApi = (params: { fileId: number }) => {
  return GET('/filemgr/fileRecord/downloadFile', params, 'blob')
}

// 删除文件
export const deleteFileApi = (params: { fileId: number }) => {
  return GET('/filemgr/fileRecord/deleteFile', params)
}

export type FileAuthParams = {
  fileId: number
  userIds: string
  fileClassify: number
}

// 编辑文件权限
export const updateFileAuthApi = (params: FileAuthParams) => {
  return POST('/filemgr/fileAuth/updateFileAuth', params)
}

// 根据文件查询权限
export const queryAuthByFileApi = (params: { fileId: number }) => {
  return POST('/filemgr/fileAuth/queryAuthByFileId', params, 'json', { __NO_SURVEY__: true })
}

// 获取已上传切片
export const getUploadedChunksApi = (params: { md5: string }) => {
  return POST<string>('/filemgr/fileRecord/getNotCompleteFile', params, 'json', { __NO_SURVEY__: true })
}

// 取消上传
export const cancelUploadedChunksApi = (params: { md5: string }) => {
  return POST('/filemgr/fileRecord/deleteByMd5', params, 'json', { __NO_SURVEY__: true })
}

export type MergeChunksParams = {
  md5: string
  userIds: string
  chunks: number
  sumPartSize: number
  fileName: string
  fileClassify: number
  uploadId: string
}
// 合并切片
export const mergeUploadedChunksApi = (params: MergeChunksParams) => {
  return POST('/filemgr/fileRecord/completeUpload', params)
}
// 获取uploadId
export const getUploadIdApi = (params: { fileName: string }) => {
  return POST<string>('/filemgr/fileRecord/getUploadId', params, 'json', { __NO_SURVEY__: true })
}

export type CompleteFileType = {
  fileName: string
  fileId: number
  fileUrl: string
  md5: string
}
// 获取已存在的文件
export const getCompleteFile = (params: { md5: string }) => {
  return GET<CompleteFileType>('/filemgr/fileRecord/queryIsExist', params)
}

export type SaveDownloadRecordParams = {
  fileId: number
  fileName: string
}

// 保存文件下载记录
export const saveFileDownloadRecordApi = (params: SaveDownloadRecordParams) => {
  return POST('/filemgr/fileRecord/saveFileDownloadRecord', params, 'json', { __NO_SURVEY__: true })
}

type DownloadInfoType = {
  count: number
  userNames: string[]
}

// 获取文件下载记录
export const getDownloadInfoApi = (params: { fileId: number }) => {
  return POST<DownloadInfoType>('/filemgr/fileRecord/getDownloadInfo', params, 'json', { __NO_SURVEY__: true })
}
