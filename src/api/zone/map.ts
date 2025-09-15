import { GET, POST } from '@/utils/request'

export type ReqMapPage = PageType & { projectId?: number }
export type ResMapPage = {
  creator: string
  creatorTime: number
  id: number
  projectAddress: string
  projectId: number
  projectMapUrl: string
  projectName: string
  updateTime: number
}

export const getMapPagesApi = (params: ReqMapPage) => {
  return GET<{ total: number; records: ResMapPage[] }>('/account/map/pageMap', params)
}

export type ReqAddMap = {
  projectId: number
  projectMapUrl: string
}
export const addMapApi = (params: ReqAddMap) => {
  return POST('/account/map/addMap', params)
}

export type ReqUpdateMap = ReqAddMap & { id: number }
export const updateMapApi = (params: ReqUpdateMap) => {
  return POST('/account/map/updateMap', params)
}

export const deleteMapApi = (params: { id: number }) => {
  return GET('/account/map/deleteMap', params)
}
