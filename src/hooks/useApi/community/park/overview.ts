/*
 * @Author: linqibin
 * @Date: 2022-02-21 17:36:05
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-06 09:18:20
 * @Description: 停车概览api相关hooks
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { ParkOverview } from '@/api/community'
import { useCallback, useState } from 'react'

export function useParkOverviewApi() {
  const [projectIds, setProjectIds] = useState<string>()
  const [dayStatistic, setDayStatistic] = useState<ParkOverview.StatisType>()
  const [trafficFlow, setTrafficFlow] = useState<ParkOverview.TrafficFlowType>({
    inFlow: [],
    outFlow: [],
  })
  const [parkLotRevenue, setParkLotRevenue] = useState<ParkOverview.ParkLotRevenueType>({
    tempFlow: [],
    cardFlow: [],
  })
  const [parkAbnormalOpen, setParkAbnormalOpen] = useState<ParkOverview.ParkAbnormalOpenType[]>([])
  const [payTypeStatis, setPayTypeStatis] = useState<ParkOverview.PayType[]>([])
  const fetchDayStatistics = useCallback(async () => {
    try {
      const res = await ParkOverview.fetchDayStatisticsApi()
      const { code, data } = res
      if (code === 200) {
        setDayStatistic(data)
        setProjectIds(data.projectIds)
      }
    } catch (err) {}
  }, [])
  const fetchTrafficFlow = useCallback(async (params: { type: number }) => {
    try {
      setTrafficFlow({
        inFlow: [],
        outFlow: [],
      })
      const res = await ParkOverview.fetchTrafficFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setTrafficFlow(data)
      }
    } catch (err) {}
  }, [])
  const fetchParkLotRevenue = useCallback(async (params: { type: number }) => {
    try {
      const res = await ParkOverview.fetchParkLotRevenueApi(params)
      const { code, data } = res
      if (code === 200) {
        setParkLotRevenue(data)
      }
    } catch (err) {}
  }, [])
  const fetchParkAbnormalOpen = useCallback(async (params: { type: number }) => {
    try {
      const res = await ParkOverview.fetchParkAbnormalOpenApi(params)
      const { code, data } = res
      if (code === 200) {
        setParkAbnormalOpen(data)
      }
    } catch (err) {}
  }, [])
  const fetchPayStatistics = useCallback(async (params: { type: number }) => {
    try {
      const res = await ParkOverview.fetchPayStatisticsApi(params)
      const { code, data } = res
      if (code === 200) {
        setPayTypeStatis(data)
      }
    } catch (err) {}
  }, [])
  const toLocaleString = useCallback(
    (key: keyof ParkOverview.StatisType) => {
      return dayStatistic?.[key]?.toLocaleString()
    },
    [dayStatistic],
  )
  return {
    projectIds,
    dayStatistic,
    setDayStatistic,
    fetchDayStatistics,
    trafficFlow,
    fetchTrafficFlow,
    parkLotRevenue,
    fetchParkLotRevenue,
    parkAbnormalOpen,
    fetchParkAbnormalOpen,
    payTypeStatis,
    fetchPayStatistics,
    toLocaleString,
  }
}
