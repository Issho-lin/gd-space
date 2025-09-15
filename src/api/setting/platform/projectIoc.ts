import { GET, POST, POSTFORM } from '@/utils/request'

export type ReqProjectIocConfig = PageType & {
  projectId?: number
}

export type ResProjectIocConfig = {
  id: number
  projectId: number
  projectName: string
  iocType: number
  picType: number
  iocUrl: string
}

export const getProjectIocConfigPagesApi = (params: ReqProjectIocConfig) => {
  return GET<{ total: number; data: ResProjectIocConfig[] }>('/account/iocMap/getImgPage', params)
}

export type ReqSaveProjectIocConfig = {
  projectId: number
  iocType: number
  picType: number
  iocUrl: string
}
export const saveProjectIocConfigApi = (params: ReqSaveProjectIocConfig) => {
  return POST('/account/iocMap/saveImage', params)
}

export const updateProjectIocConfigApi = (params: ReqSaveProjectIocConfig) => {
  return POST('/account/iocMap/updateImage', params)
}

export type ReqUploadProjectIocBgi = {
  file: File
}
export const uploadUrl = '/account/iocMap/upload'
export const uploadProjectIocBgiApi = (params: ReqUploadProjectIocBgi) => {
  return POSTFORM(uploadUrl, params, 'blob')
}

export type ReqProjectIocBg = {
  projectId: number
  iocType: number
}
export type ResProjectIocBg = {
  picType: number
  iocUrl: string
}
export const getProjectIocBgApi = (params: ReqProjectIocBg) => {
  return GET<ResProjectIocBg>('/account/iocMap/getTypeImg', params, 'json', {
    __NO_WARNING__: true,
  })
}
