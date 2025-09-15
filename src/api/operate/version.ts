/*
 * @Author: linqibin
 * @Date: 2024-01-18 11:28:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:40:32
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type ResAppVersion = {
  id: string
  versionName: string
  versionNumber: string
  details: string
  url: string
  updateType: number
  appType: string
  issueStatus: number
  issueTime: string
  createTime: string
}

export const getAppVersionPagesApi = (params: PageType) => {
  return GET<{
    total: number
    records: ResAppVersion[]
  }>('/account/app/version/getPage', params)
}

export type ReqUploadAppPackage = {
  file: File
}

export const uploadAppPackageApi = (params: ReqUploadAppPackage) => {
  return POSTFORM<string>('/account/app/version/upload', params)
}

export const UPLOAD_APP_PACKAGE_URL = '/account/app/version/upload'

export type ReqAddAppVersion = {
  versionName: string
  versionNumber: string
  details: string
  updateType: number
  url: string
  appType: string
}
export const addAppVersionApi = (params: ReqAddAppVersion) => {
  return POST('/account/app/version/addVersion', params)
}

export type ReqUpdateAppVersion = ReqAddAppVersion & {
  id: string
}
export const updateAppVersionApi = (params: ReqUpdateAppVersion) => {
  return POST('/account/app/version/updateVersion', params)
}

export type ReqReleaseAppVersion = {
  id: string
}
export const releaseAppVersionApi = (params: ReqReleaseAppVersion) => {
  return POST('/account/app/version/issue', params)
}

export type ReqDeleteAppVersion = ReqReleaseAppVersion

export const deleteAppVersionApi = (params: ReqDeleteAppVersion) => {
  return POST('/account/app/version/deleteVersion', params)
}
