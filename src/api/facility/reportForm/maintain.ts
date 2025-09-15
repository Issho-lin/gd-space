import { GET } from '@/utils/request'

export type ReqMaintainList = {}

export type ResMaintainTaskList = {}
/** 获取保养任务完成情况 */
export const getMaintainTaskListApi = (params: ReqMaintainList) => {
  return GET<ResMaintainTaskList[]>('', params)
}
/** 导出保养任务完成情况 */
export const exportMaintainTaskListApi = (params: ReqMaintainList) => {
  return GET('', params, 'blob')
}

export type ReqMaintainDetail = {}

export type ResMaintainTaskDetail = {}

/** 获取保养任务完成情况-详情 */
export const getMaintainTaskDetailApi = (params: ReqMaintainDetail & PageType) => {
  return GET<{
    total: number
    data: ResMaintainTaskDetail[]
  }>('', params)
}
/** 导出保养任务完成情况-详情 */
export const exportMaintainTaskDetailApi = (params: ReqMaintainDetail) => {
  return GET('', params, 'blob')
}

export type ResMaintainHandlerList = {}
/** 获取保养处理人任务完成情况 */
export const getMaintainHandlerListApi = (params: ReqMaintainList) => {
  return GET<ResMaintainHandlerList[]>('', params)
}
/** 导出保养处理人任务完成情况 */
export const exportMaintainHandlerListApi = (params: ReqMaintainList) => {
  return GET('', params, 'blob')
}

export type ResMaintainHandlerDetail = {}
/** 获取保养处理人任务完成情况-详情 */
export const getMaintainHandlerDetailApi = (params: ReqMaintainDetail & PageType) => {
  return GET<{
    total: number
    data: ResMaintainHandlerDetail[]
  }>('', params)
}
/** 导出保养处理人任务完成情况-详情 */
export const exportMaintainHandlerDetailApi = (params: ReqMaintainDetail) => {
  return GET('', params, 'blob')
}

export type ResMaintainCategoryList = {}
/** 获取保养产品品类任务完成情况 */
export const getMaintainCategoryListApi = (params: ReqMaintainList) => {
  return GET<ResMaintainCategoryList[]>('', params)
}
/** 导出保养产品品类任务完成情况 */
export const exportMaintainCategoryListApi = (params: ReqMaintainList) => {
  return GET('', params, 'blob')
}

export type ResMaintainCategoryDetail = {}
/** 获取保养产品品类任务完成情况-详情 */
export const getMaintainCategoryDetailApi = (params: ReqMaintainDetail & PageType) => {
  return GET<{
    total: number
    data: ResMaintainCategoryDetail[]
  }>('', params)
}
/** 导出保养产品品类任务完成情况-详情 */
export const exportMaintainCategoryDetailApi = (params: ReqMaintainDetail) => {
  return GET('', params, 'blob')
}
