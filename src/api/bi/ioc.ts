/*
 * @Author: linqibin
 * @Date: 2022-06-06 12:20:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:55:49
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ProjectInfoType = {
  projectName: string
  longitude: string
  latitude: string
  projectArea: number
  regionInfo: string
  ownerNum: number
  tenantNum: number
}
// 社区概况统计-项目
export const fetchProjectInfoApi = (params: { projectId: number }) => {
  return GET<ProjectInfoType>('/ioc/iocProj/info', params)
}

export type ProjDeviceStatisType = {
  total: number
  abnormal: number
  onLine: number
  offLine: number
  alarm: number
  payTotal: number
  tempTotal: number
  intactRate: string
}
// 设备概况统计-项目
export const fetchProjDeviceStatisApi = (params: { projectId: number }) => {
  return GET<ProjDeviceStatisType>('/ioc/iocProj/statist', params)
}

export type FetchProjAlarmParams = {
  projectId: number
  // 1 今日，2 本月
  type: number
}

export type ProjAlarmStatisType = {
  eventSum: number
  doSum: number
  unDoSum: number
}

export type ProjAlarmListType = {
  eventTime: string
  eventDesc: string
  eventStatus: number
  createTime: string
}
export interface ProjAlarmType extends ProjAlarmStatisType {
  security: ProjAlarmListType[]
}
// 异常告警-项目
export const fetchProjAlarmApi = (params: FetchProjAlarmParams) => {
  return GET<ProjAlarmType>('/ioc/iocProj/alarm', params)
}

export type FetchProjEnergyParams = {
  projectId: number
  // 1 电，2 水，3 气，4 油
  energyType: number
}
export type ProjEnergyLineType = {
  xpos: string
  flow: number
}
// 能耗趋势分析-项目
export const fetchProjEnergyLineApi = (params: FetchProjEnergyParams) => {
  return GET<{
    warningUsage: number
    flowList: ProjEnergyLineType[]
  }>('/ioc/iocProj/energy', params)
}

export type ProjTrafficType = {
  personFlow: {
    xpos: string
    flow: number
  }[]
  trafficFlow: {
    xpos: string
    flow: number
  }[]
}
// 通行分析-项目
export const fetchProjTrafficLineApi = (params: { projectId: number }) => {
  return GET<ProjTrafficType>('/ioc/iocProj/traffic', params)
}

// 集团组织概况及其项目数据
export const fetchIocOrgInfoApi = (params: { orgId: number }) => {
  return GET('/ioc/iocOrg/info', params)
}

// 集团异常记录
export const fetchIocAbnormalListApi = (params: { orgId: number; type: number }) => {
  return GET('/ioc/iocAbnormal/list/byOrg', params)
}

export type OrgDeviceStatisType = {
  total: number
  onLine: number
  offLine: number
}

export type OrgDevicePerType = {
  total: number
  subCategoryName: string
  percentage: number
}

export type OrgDeviceInfoType = {
  statistics: OrgDeviceStatisType
  percentageList: OrgDevicePerType[]
}
// 设备概况-集团
export const fetchOrgDeviceInfoApi = (params: { orgId: number }) => {
  return GET<OrgDeviceInfoType>('/ioc/iocDevice/info', params)
}

export type FetchOrgAlarmParams = {
  orgId: number
  // 1：天，2：月
  type: number
}

export type OrgAlarmStatisType = {
  total: number
  doSum: number
  unDoSum: number
}
export type OrgAlarmListType = {
  orgId: number
  orgName: string
  total: number
}
export type OrgAlarmType = {
  abnormalVO: OrgAlarmStatisType
  orgAbnormalList: OrgAlarmListType[]
}
// 异常告警-集团
export const fetchOrgAlarmApi = (params: FetchOrgAlarmParams) => {
  return GET<OrgAlarmType>('/ioc/iocAbnormal/info', params)
}

// 重点关注视频
export const fetchFocusDeviceApi = (params: { projectId: number }) => {
  return GET('/ioc/iocProj/focusDevice', params)
}

// 地图点位设备
export const fetchMapDeviceApi = (params: { projectId: number }) => {
  return GET('/ioc/iocProj/mapDevice', params)
}

export type PersonFlowType = {
  xpos: string
  flow: number
}
// 人行趋势-集团
export const fetchOrgPersonFlowApi = (params: { orgId: number }) => {
  return GET<PersonFlowType[]>('/ioc/iocOrg/person/flow', params)
}

export type CarFlowType = {
  inFlow: PersonFlowType[]
  outFlow: PersonFlowType[]
}
// 车行趋势-集团
export const fetchOrgCarFlowApi = (params: { orgId: number }) => {
  return GET<CarFlowType>('/ioc/iocOrg/car/flow', params)
}

export type IncomePieType = {
  parkingIncome: number
  otherIncome: number
}
export type IncomeLineType = {
  payTime: string
  cashAmount: number
}
export interface IncomeType extends IncomePieType {
  total: number
  flowList: IncomeLineType[]
}
// 运营收入分析-集团
export const fetchIncomeApi = (params: { orgId: number }) => {
  return GET<IncomeType>('/ioc/iocParking/income', params)
}

export type ProjIncomePieType = {
  parkingAmount: number
  otherAmount: number
}

export interface ProjIncomeType extends ProjIncomePieType {
  flowList: IncomeLineType[]
}
// 运营收入分析-项目
export const fetchProjIncomeApi = (params: { projectId: number }) => {
  return GET<ProjIncomeType>('/ioc/iocProj/income', params)
}

export type FetchOrgEnergyParams = {
  orgId: number
  // 1 电，2 水，3 气，4 油
  energyType: number
}
// 能耗趋势分析-集团片区
export const fetchOrgEnergyLineApi = (params: FetchOrgEnergyParams) => {
  return GET<ProjEnergyLineType[]>('/ioc/iocOrg/energy/flow', params)
}
