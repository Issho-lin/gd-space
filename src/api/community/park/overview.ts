/*
 * @Author: linqibin
 * @Date: 2022-02-15 12:21:30
 * @LastEditors: linqibin
 * @LastEditTime: 2022-03-28 09:37:59
 * @Description: 停车概览接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type PayType = {
  xpos: string
  flow: number
}

export type StatisType = {
  tempPay: number
  payTotal: string
  monthCardPay: number
  parkingTotal: number
  parkingLot: number
  vehicleFlow: number
  parkingRate: string
  payType: PayType[]
  projectIds: string
}

export const fetchDayStatisticsApi = () => {
  return GET<StatisType>('/platform/parkingOverview/dayStatistic')
}

export type TrafficFlowType = {
  inFlow: {
    xpos: string
    flow: number
  }[]
  outFlow: {
    xpos: string
    flow: number
  }[]
}
// type：0 今日，1 近7，2 近30
export const fetchTrafficFlowApi = (params: { type: number }) => {
  return GET<TrafficFlowType>('/platform/parkingOverview/trafficFlow', params)
}

export type ParkLotRevenueType = {
  tempFlow: {
    payTime: string
    cashAmount: number
  }[]
  cardFlow: {
    payTime: string
    cashAmount: number
  }[]
}
// type：	0 本月，1 本季 2 本年
export const fetchParkLotRevenueApi = (params: { type: number }) => {
  return GET<ParkLotRevenueType>('/platform/parkingOverview/revenue', params)
}

export type ParkAbnormalOpenType = {
  xpos: string
  flow: number
}
// type：0 今日，1 近7，2 近30
export const fetchParkAbnormalOpenApi = (params: { type: number }) => {
  return GET<ParkAbnormalOpenType[]>('/platform/parkingOverview/errorOpen', params)
}

// type: 1 近7天，2 近30天
export const fetchPayStatisticsApi = (params: { type: number }) => {
  return GET<PayType[]>('/platform/parkingOverview/payStatistics', params)
}
