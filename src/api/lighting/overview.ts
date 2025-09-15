/*
 * @Author: linqibin
 * @Date: 2024-01-18 11:28:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 14:45:24
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ResLightingDeviceStatistics = {
  /** 设备总数 */
  totalCount: number
  /** 在线设备数 */
  onlineCount: number
  /** 离线设备数 */
  offlineCount: number
  /** 未激活设备数 */
  notActiveCount: number
}

/** 设备统计 */
export const fetchLightingDeviceStatisticsApi = () => {
  return GET<ResLightingDeviceStatistics>('/platform/efflight/dataOverview/findDeviceCount')
}

export type ResRecentEnergyContrast = {
  todayEnergy: number
  yesterdayEnergy: number
  recentYesterday: number
  recentYesterdayPercent: number
}
/** 数据概览-近期能耗对比 */
export const fetchRecentEnergyContrastApi = () => {
  return GET<ResRecentEnergyContrast>('/platform/effLightElectricityMeterData/recentEnergyContrast')
}

export type ResYearEnergyContrast = {
  yearEnergy: number
  lastYearEnergy: number
  recentLastYear: number
  recentLastPercent: number
}
/** 数据概览-年度能耗对比 */
export const fetchYearEnergyContrastApi = () => {
  return GET<ResYearEnergyContrast>('/platform/effLightElectricityMeterData/yearEnergyContrast')
}

export type ReqYearAnalysisContrast = {
  targetEnergy?: number
}
export type ResYearAnalysisContrast = {
  lampNum: number
  realEnergy: number
  targetEnergy: number
  diffCarbonEmission: number
  carbonEmission: number
}
/** 数据概览-年用电分析对比 */
export const fetchYearAnalysisContrastApi = (params: ReqYearAnalysisContrast) => {
  return GET<ResYearAnalysisContrast>('/platform/efflight/dataOverview/yearEleAnalyse', params)
}

export type ReqEnergyOverview = {
  timeType: 'week' | 'month' | 'year'
  startTime: string
  endTime: string
}
export type ResEnergyOverview = {
  statTime: string
  totalKwh: number
}
/** 数据概览-能耗总览 */
export const fetchEnergyOverviewApi = (params: ReqEnergyOverview) => {
  return POST<ResEnergyOverview[]>('/platform/effLightElectricityMeterData/stat', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ResDeviceAlarm = {
  id: number
  alarmName: string
  alarmTime: string
  alarmType: number
  description: string
  deviceName: string
  processName: string
}
/** 数据概览-设备告警 */
export const fetchDeviceAlarmApi = () => {
  return GET<ResDeviceAlarm[]>('/platform/effLightWarningInfo/list')
}

export type ResYearTargetEnergy = {
  id: string
  targetEnergy: number
}
/** 查询年目标能耗 */
export const fetchYearTargetEnergyApi = () => {
  return GET<ResYearTargetEnergy>('/platform/effLightElectricityMeterData/findTargetEnergy')
}

/** 修改年目标能耗 */
export const updateYearTargetEnergyApi = (params: ResYearTargetEnergy) => {
  return POST<ResYearTargetEnergy>(
    '/platform/effLightElectricityMeterData/updateTargetEnergy',
    params,
  )
}
