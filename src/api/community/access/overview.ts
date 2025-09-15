/*
 * @Author: linqibin
 * @Date: 2022-01-21 08:44:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:16:46
 * @Description: 门禁概览接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type DayStatisType = {
  deviceTotal: number
  dayFlowTotal: number
  peopleTotal: number
  visitorTotal: number
  tempTotal: number
}

export type DayOpenRecordType = {
  openStatus: number
  openTime: string
  userName: string
  userBuildingName: string
  userHouseName: string
  userSystemForm: string
  devBuildingName: string
}

export interface StatisType extends DayStatisType {
  projectIds: string
  dayOpenRecord: DayOpenRecordType[]
}

export const fetchDayStatisticsApi = () => {
  return GET<StatisType>('/platform/accessOverview/dayStatistics')
}

export type FlowType = {
  xpos: string
  flow: number
  userNum: number
}

export type ChartDataType = {
  dayFlow: FlowType[]
  weekFlow: FlowType[]
  monthFlow: FlowType[]
  quarterFlow: FlowType[]
  openModeFlow: FlowType[]
  peopleFlow: FlowType[]
  peopleOtherFlow: FlowType[]
  openSuccessRate: string
}

export type CoordType = {
  xAxis: string[]
  yAxis: number[]
  userNum: number[]
}

export type PieDataType = {
  value: number
  name: string
}

export const fetchChartDataApi = () => {
  return GET<ChartDataType>('/platform/accessOverview/timeFlow')
}

export const fetchAccessFlowApi = (params: { type: number }) => {
  return GET<FlowType[]>('/platform/accessOverview/accessFlow', params)
}
