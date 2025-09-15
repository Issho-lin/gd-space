import { GET, POST } from '@/utils/request'

export type ReqPlanRecordPage = PageType & {
  projectId: number
  searchKey?: string
}

export type ResPlanRecordPage = {
  recordId: number
  reserveId: number
  reserveName: string
  /** 预案执行状态 1 执行中，2已结束 */
  reserveStatus: number
  recoveryTime: number
  createTime: number
  deviceId: string
  deviceName: string
  devicePosition: string
  areaCode: string
  areaName: string
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  recordDesc: string
  creator: string
}

export const getPlanRecordPagesApi = (params: ReqPlanRecordPage) => {
  return GET<{ total: number; data: ResPlanRecordPage[] }>(
    '/operation/reserve/record/planRecordPage',
    params,
  )
}

export type ReqExportPlanRecord = {
  projectId: number
  searchKey?: string
}
export const exportPlanRecordApi = (params: ReqExportPlanRecord) => {
  return GET('/operation/reserve/record/exportPlanRecord', params, 'blob')
}

export type ReqPlanRecordDetail = {
  recordId: number
}
export type ResPlanRecordDetail = {
  flowId: number
  flowName: string
  exeRecord: string
  /** 节点编码（固定编码：启动预案：START,派人现场处理:SITE_HANDING,拨打119:CALL119,向上级汇报:HIGHER_UPS,配合逃生:ESCAPE,处理完毕：END） */
  flowCode: string
  parentCode: string
  handlers: string
  handleTime: number
}
export const getPlanRecordDetailApi = (params: ReqPlanRecordDetail) => {
  return GET<ResPlanRecordDetail[]>('/operation/reserve/record/planRecordDetail', params)
}

export type ReqDelPlanRecord = {
  recordId: number
}
export const deletePlanRecordApi = (params: ReqDelPlanRecord) => {
  return POST('/operation/reserve/record/delete', params)
}

export type ReqOperatePlan = {
  recordId: number
  flowCode: string
  exeRecord: string
}
export const operatePlanApi = (params: ReqOperatePlan) => {
  return POST('/operation/reserve/record/operate', params)
}

export type ReqEndPlan = {
  recordId: number
}
export const endPlanApi = (params: ReqEndPlan) => {
  return POST('/operation/reserve/record/endPlan', params)
}

export type ReqPlanRecordFlow = {
  recordId: number
}
export type ResPlanRecordFlow = {
  flowId: number
  flowName: string
  exeRecord: string
  /** 节点编码（固定编码：启动预案：START,派人现场处理:SITE_HANDING,拨打119:CALL119,向上级汇报:HIGHER_UPS,配合逃生:ESCAPE,处理完毕：END） */
  flowCode: string
  parentCode: string
  handlers: string
  handleTime: number
  /** 是否开启，1 开启，0 关闭 */
  openStatus: number
  /** 已完成，1 是，0 否 */
  isDone: number
}
export const getPlanRecordFlowApi = (params: ReqPlanRecordFlow) => {
  return GET<ResPlanRecordFlow[]>('/operation/reserve/record/planRecordFlow', params)
}

export type ReqRecordDetail = {
  recordId: number
  needFlow: boolean
}
export type ResRecordDetail = ResPlanRecordPage
export const getRecordDetailApi = (params: ReqRecordDetail) => {
  return GET<ResRecordDetail>('/operation/reserve/record/recordDetail', params)
}
