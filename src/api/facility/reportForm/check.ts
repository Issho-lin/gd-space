import { GET } from '@/utils/request'

export type ReqCheckList = {}

export type ResCheckTaskList = {}
/** 获取巡检任务完成情况 */
export const getCheckTaskListApi = (params: ReqCheckList) => {
  return GET<ResCheckTaskList[]>('/facility/inspection/report/task/state', params)
}
/** 导出巡检任务完成情况 */
export const exportCheckTaskListApi = (params: ReqCheckList) => {
  return GET('', params, 'blob')
}

export type ReqCheckDetail = {}

export type ResCheckTaskDetail = {}

/** 获取巡检任务完成情况-详情 */
export const getCheckTaskDetailApi = (params: ReqCheckDetail & PageType) => {
  return GET<{
    total: number
    data: ResCheckTaskDetail[]
  }>('', params)
}
/** 导出巡检任务完成情况-详情 */
export const exportCheckTaskDetailApi = (params: ReqCheckDetail) => {
  return GET('', params, 'blob')
}

export type ResCheckHandlerList = {}
/** 获取巡检处理人任务完成情况 */
export const getCheckHandlerListApi = (params: ReqCheckList) => {
  return GET<ResCheckHandlerList[]>('', params)
}
/** 导出巡检处理人任务完成情况 */
export const exportCheckHandlerListApi = (params: ReqCheckList) => {
  return GET('', params, 'blob')
}

export type ResCheckHandlerDetail = {}
/** 获取巡检处理人任务完成情况-详情 */
export const getCheckHandlerDetailApi = (params: ReqCheckDetail & PageType) => {
  return GET<{
    total: number
    data: ResCheckHandlerDetail[]
  }>('', params)
}
/** 导出巡检处理人任务完成情况-详情 */
export const exportCheckHandlerDetailApi = (params: ReqCheckDetail) => {
  return GET('', params, 'blob')
}

export type ResCheckQuestionList = {}
/** 获取巡检发现问题情况 */
export const getCheckQuestionListApi = (params: ReqCheckList) => {
  return GET<ResCheckQuestionList[]>('', params)
}
/** 导出巡检发现问题情况 */
export const exportCheckQuestionListApi = (params: ReqCheckList) => {
  return GET('', params, 'blob')
}

export type ResCheckQuestionDetail = {}
/** 获取巡检发现问题情况-详情 */
export const getCheckQuestionDetailApi = (params: ReqCheckDetail & PageType) => {
  return GET<{
    total: number
    data: ResCheckQuestionDetail[]
  }>('', params)
}
/** 导出巡检发现问题情况-详情 */
export const exportCheckQuestionDetailApi = (params: ReqCheckDetail) => {
  return GET('', params, 'blob')
}

export type ResCheckSubTaskList = {}
/** 获取巡检子任务完成情况 */
export const getCheckSubTaskListApi = (params: ReqCheckList) => {
  return GET<ResCheckSubTaskList[]>('', params)
}
/** 导出巡检任务完成情况 */
export const exportCheckSubTaskListApi = (params: ReqCheckList) => {
  return GET('', params, 'blob')
}

export type ResCheckSubTaskDetail = {}

/** 获取巡检任务完成情况-详情 */
export const getCheckSubTaskDetailApi = (params: ReqCheckDetail & PageType) => {
  return GET<{
    total: number
    data: ResCheckSubTaskDetail[]
  }>('', params)
}
/** 导出巡检任务完成情况-详情 */
export const exportCheckSubTaskDetailApi = (params: ReqCheckDetail) => {
  return GET('', params, 'blob')
}
