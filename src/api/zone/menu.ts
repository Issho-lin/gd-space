import { GET, POST } from '@/utils/request'

export type ResAuthAppletMenu = {
  resId: number
  resName: string
  resType: string
  parentId: number
  checked: boolean
  sort: number
  children: ResAuthAppletMenu[]
}

export const getAuthAppletMenuApi = (params: { projectId: number }) => {
  return GET<ResAuthAppletMenu[]>('/account/proRes/getAuthRes', params)
}

export type ReqSaveAuthAppletMenu = {
  projectId: number
  resIds: number[]
}
export const saveAuthAppletMenuApi = (params: ReqSaveAuthAppletMenu) => {
  return POST('/account/proRes/saveAuthRes', params)
}
