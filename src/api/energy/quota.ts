/*
 * @Author: linqibin
 * @Date: 2024-05-08 14:09:40
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-08 09:52:27
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqQuotaPlanPage = PageType & {
  planName?: string
  typeConfigId?: number
  projectId?: number
}

export type ResQuotaPlanPage = {
  actualEnergy: number
  /** 审批状态(0-待审批、1-审核通过、2-驳回、3-——) */
  approveStatus: number
  consumeRatio: string
  createTime: string
  differEnergy: number
  energyModelId: number
  energyModelSubItemId: number
  energyModelSubItemName: string
  maxDeviationRange: number
  minDeviationRange: number
  normalRangeEnd: number
  normalRangeStart: number
  planEndDate: string
  planName: string
  planStartDate: string
  /** 计划状态(0-未开始、1-进行中、2-已结束、3-已取消) */
  planStatus: number
  projectId: number
  projectName: string
  quotaPlanId: number
  seriousDeviationMaxRange: number
  seriousDeviationMinRange: number
  /** 启用状态(0-按时间平均拆分，1-按日类型权重拆分) */
  splitType: number
  tenantId: number
  totalEnergy: number
  typeConfigId: number
  typeName: string
  unit: string
  weightFactorHoliday: number
  weightFactorWeekday: number
  weightFactorWeekend: number
}

export const getQuotaPlanPageApi = (params: ReqQuotaPlanPage) => {
  return GET<{
    total: number
    data: ResQuotaPlanPage[]
  }>('/platform/energy/plan/page', params)
}

export type ReqAddQuotaPlan = {
  approveStatus: number
  energyModelId: number
  energyModelSubItemId: number
  energyModelSubItemName: string
  energyQuotaCalendarList: {
    dateType: number
    oldDateType: number
    isModifiedEnergy: number
    modifiedEnergy: number
    quotaCalendarId?: number
    quotaDate: string
    quotaEnergy: number
    quotaPlanId?: number
  }[]
  maxDeviationRange: number
  minDeviationRange: number
  normalRangeEnd: number
  normalRangeStart: number
  planEndDate: string
  planName: string
  planStartDate: string
  planStatus: number
  projectId: number
  projectName: string
  seriousDeviationMaxRange: number
  seriousDeviationMinRange: number
  splitType: number
  totalEnergy: number
  typeConfigId: number
  unit: string
  weightFactorHoliday: number
  weightFactorWeekday: number
  weightFactorWeekend: number
}
export const addQuotaPlanApi = (params: ReqAddQuotaPlan) => {
  return POST('/platform/energy/plan/add', params, 'json', { __NO_SURVEY__: true })
}

export type ReqUpdateQuotaPlan = ReqAddQuotaPlan & { quotaPlanId: number }
export const updateQuotaPlanApi = (params: ReqUpdateQuotaPlan) => {
  return POST('/platform/energy/plan/update', params, 'json', { __NO_SURVEY__: true })
}

export type ReqQuotaCalendar = {
  energyQuotaCalendarList?: {
    dateType: number
    isModifiedEnergy: number
    modifiedEnergy: number
    quotaCalendarId?: number
    quotaDate: string
    quotaEnergy: number
    quotaPlanId?: number
  }[]
  planEndDate: string
  planStartDate: string
  splitType: number
  totalEnergy: number
  unit: string
  weightFactorHoliday: number
  weightFactorWeekday: number
  weightFactorWeekend: number
}

export type ResQuotaCalendar = {
  /** 日期类型（0-工作日、1-周末、2-节假日） */
  dateType: number
  oldDateType: number
  /** 是否修改能耗额度（0-否、1-是） */
  isModifiedEnergy: number
  modifiedEnergy: number
  quotaCalendarId: number
  quotaDate: string
  quotaEnergy: number
  quotaPlanId: number
}

export const getQuotaCalendarApi = (params: ReqQuotaCalendar) => {
  return POST<ResQuotaCalendar[]>('/platform/energy/plan/getEnergyQuotaCalendar', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export const deleteQuotaPlanApi = (params: { quotaPlanId: number }) => {
  return GET('/platform/energy/plan/delete', params)
}

export type ResQuotoPlanBasicInfo = ResQuotaPlanPage & {
  energyQuotaCalendarList: ReqAddQuotaPlan['energyQuotaCalendarList']
}
export const getQuotoPlanBasicInfoApi = (params: { quotaPlanId: number }) => {
  return GET<ResQuotoPlanBasicInfo>('/platform/energy/plan/queryBasicInfo', params)
}

export type ReqQuotoPlanPreBasicInfo = {
  quotaPlanId: number
  approvalId: number
}
export const getQuotoPlanPreBasicInfoApi = (params: ReqQuotoPlanPreBasicInfo) => {
  return GET<ResQuotoPlanBasicInfo>('/platform/energy/approval/queryOldQuotaPlan', params)
}

export type ResEnergyTypeList = {
  id: number
  typeName: string
  basicUnitKwh: string
}
export const getEnergyTypeListApi = (params: { projectId: number }) => {
  return GET<ResEnergyTypeList[]>('/platform/energy/typeConfig/getList', params)
}

/*****************************************定额监测************************************************ */
export type ReqQutoMonitorPages = PageType & {
  projectId: number
  dayTime: string
  searchKey?: string
}
export type ResQutoMonitorPages = {
  monitorResult: string
  monitorStatus: number
  hourlyDiagnosis: string
  planName: string
  modelName: string
  typeName: string
  quotaPlanId: number
  basicUnit: string
}
export const getQutoMonitorPagesApi = (params: ReqQutoMonitorPages) => {
  return GET<{
    total: number
    data: ResQutoMonitorPages[]
  }>('/platform/energy/monitor/getPage', params)
}

export type ReqQutoMonitorHour = {
  quotaPlanId: number
  dayTime: string
}
export type ResQutoMonitorHour = {
  quotaPlanId: number
  dayTime: string
  hourTime: string
  timeRange: string
  planEnergy: string
  actualEnergy: string
  deviationEnergy: string
  deviationRatio: string
  /** 偏差高低  1 高,0 平，-1 低 */
  deviationHeight: number
}
export const getQutoMonitorHourApi = (params: ReqQutoMonitorHour) => {
  return GET<ResQutoMonitorHour[]>('/platform/energy/monitorHour/getByPlanId', params)
}

export type ReqQutoMonitorAbnormal = ReqQutoMonitorHour
export type ResQutoMonitorAbnormal = {
  monitorResult: string
  normalLower: number
  normalUpper: number
  lowerAbnormal: {
    quotaPlanId: number
    dayTime: string
    hourTime: string
    timeRange: string
    planEnergy: string
    actualEnergy: string
    deviationEnergy: string
    deviationRatio: string
    deviationHeight: number
    checkStatus: number
    checkTime: number
  }[]
  upperAbnormal: {
    quotaPlanId: number
    dayTime: string
    hourTime: string
    timeRange: string
    planEnergy: string
    actualEnergy: string
    deviationEnergy: string
    deviationRatio: string
    deviationHeight: number
    checkStatus: number
    checkTime: number
  }[]
}
export const getQutoMonitorAbnormalApi = (params: ReqQutoMonitorAbnormal) => {
  return GET<ResQutoMonitorAbnormal>('/platform/energy/monitorHour/getAbnormal', params)
}

export type ReqModelList = {
  energyTypeId?: number
  projectId: number
  modelStatus?: number
}
export type ResModelList = {
  id: number
  energyTypeId: number
  /** 模型状态，1：已发布、0：未发布 */
  modelStatus: number
  modelName: string
  basicUnit: string
}
export const getModelListApi = (params: ReqModelList) => {
  return GET<ResModelList[]>('/platform/energy/model/list', params)
}

export type ResModelSubItemTree = {
  id: number
  modelId: number
  subItemName: string
  subTypeCode: string
  /** 统计类型，1：取下级分项的计量总和（仅一级分项可选）、2：关联计量表、3：表达式计算 */
  statisticType: number
  expression: string
  level: number
  parentId: number
  hasChild: boolean
  children: ResModelSubItemTree[]
}
export const getModelSubItemTreeApi = (params: { modelId: number }) => {
  return GET<ResModelSubItemTree>('/platform/energy/model/modelTree', params)
}

export type ReqDayMonitor = {
  quotaPlanId: number
  dayTime: string
}
export type ResDayMonitor = {
  planEnergy: number
  actualEnergy: number
  deviationEnergy: number
  deviationHeight: number
  dayTime: string
}
export const getDayMonitorApi = (params: ReqDayMonitor) => {
  return POST<ResDayMonitor>('/platform/energy/monitor/getMonitor', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqQuotaPlanList = {
  projectId: number
  typeConfigId?: number
  modelId?: number
  subItemId?: number
}
export type ResQuotaPlanList = ResQuotaPlanPage

export const getQuotaPlanListApi = (params: ReqQuotaPlanList) => {
  return GET<ResQuotaPlanList[]>('/platform/energy/plan/list', params)
}

//下载报告
export const getReportApi = (params: { quotaPlanId: number; dayTime: string }) => {
  return GET('/platform/energy/monitorHour/getReport', params)
}
