import { GET, POST } from '@/utils/request'

export type ReqPlanLibraryPage = PageType & {
  libName?: string
  projectId: number
}

export type ResPlanLibraryPage = {
  libId: number
  projectId: number
  libName: string
  libType: number
  libTypeName: string
  libImage: string
  libDesc: string
}

export const getPlanLibraryPagesApi = (params: ReqPlanLibraryPage) => {
  return GET<{ total: number; records: ResPlanLibraryPage[] }>(
    '/operation/reserve/lib/page',
    params,
  )
}

export type ReqAddPlanLibrary = {
  projectId: number
  libName: string
  libType: number
  libDesc: string
}

export const addPlanLibraryApi = (params: ReqAddPlanLibrary) => {
  return POST('/operation/reserve/lib/add', params)
}

export type ReqUpdatePlanLibrary = ReqAddPlanLibrary & { libId: number }

export const updatePlanLibraryApi = (params: ReqUpdatePlanLibrary) => {
  return POST('/operation/reserve/lib/update', params)
}

export type ReqDeletePlanLibrary = { libId: number }

export const deletePlanLibraryApi = (params: ReqDeletePlanLibrary) => {
  return GET('/operation/reserve/lib/del', params)
}

export type ResPlanLibraryList = {
  libId: number
  libName: string
}

export const getPlanLibraryListApi = (params: { projectId: number }) => {
  return GET<ResPlanLibraryList[]>('/operation/reserve/lib/getPlanLib', params)
}

export type ReqAddLibFlow = {
  libId: number
  libImage: string
  libFlowList: {
    flowName: string
    flowCode: string
    typeCode: string
    parentCode: string
    openStatus: number
  }[]
}
export const addLibFlowApi = (params: ReqAddLibFlow) => {
  return POST('/operation/reserve/lib/addLibFlow', params)
}

export type ResLibFlow = {
  flowId: number
  libId: number
  flowName: string
  flowCode: string
  typeCode: string
  parentCode: string
  openStatus: number
}
export const getLibFlowApi = (params: { libId: number }) => {
  return GET<ResLibFlow[]>('/operation/reserve/lib/getLibFlow', params)
}

export type ReqUpdateStatus = {
  libFlowId: number
  openStatus: number
}
export const updateLibFlowStatusApi = (params: ReqUpdateStatus) => {
  return GET('/operation/reserve/lib/updateStatus', params)
}
