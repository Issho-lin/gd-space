/*
 * @Author: linqibin
 * @Date: 2023-06-01 16:51:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-07 17:15:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { LightingOverview } from '@/api/lighting'
import { useCallback, useMemo, useState } from 'react'

export function useDeviceStatis() {
  const [lightingDeviceStatis, setLightingDeviceStatis] =
    useState<LightingOverview.ResLightingDeviceStatistics>()
  //   统计数据
  const statistics = useMemo(() => {
    const { totalCount, onlineCount, offlineCount, notActiveCount } = lightingDeviceStatis || {}
    return [
      { key: 'totalCount', label: '设备总数', value: totalCount ?? 0 },
      { key: 'onlineCount', label: '当前在线', value: onlineCount ?? 0 },
      { key: 'offlineCount', label: '离线设备', value: offlineCount ?? 0 },
      { key: 'notActiveCount', label: '未激活设备', value: notActiveCount ?? 0 },
    ]
  }, [lightingDeviceStatis])
  /** 设备统计 */
  const fetchLightingDeviceStatistics = useCallback(async () => {
    try {
      const res = await LightingOverview.fetchLightingDeviceStatisticsApi()
      const { code, data } = res
      if (code === 200) {
        setLightingDeviceStatis(data)
      }
    } catch (error) {}
  }, [])
  return {
    statistics,
    fetchLightingDeviceStatistics,
  }
}

export function useEnergyContrast() {
  // 近期能耗对比
  const [recentEnergy, setRecentEnergy] = useState<LightingOverview.ResRecentEnergyContrast>()
  const recentEnergyContrast = useMemo(() => {
    const { todayEnergy, yesterdayEnergy, recentYesterday, recentYesterdayPercent } =
      recentEnergy || {}
    return [
      { key: 'today', name: '今日用能', value: todayEnergy ?? 0, unit: 'kW·h' },
      { key: 'yesterday', name: '昨日用能', value: yesterdayEnergy ?? 0, unit: 'kW·h' },
      {
        key: 'compare',
        name: '较昨日趋势',
        value: recentYesterday ?? 0,
        percent: recentYesterdayPercent ?? 0,
        unit: 'kW·h',
      },
    ]
  }, [recentEnergy])
  const fetchRecentEnergyContrast = useCallback(async () => {
    try {
      const res = await LightingOverview.fetchRecentEnergyContrastApi()
      const { code, data } = res
      if (code === 200) {
        setRecentEnergy(data)
      }
    } catch (error) {}
  }, [])

  //   年度能耗对比
  const [yearEnergyData, setYearEnergyData] = useState<LightingOverview.ResYearEnergyContrast>()
  const yearEnergyContrast = useMemo(() => {
    const { yearEnergy, lastYearEnergy, recentLastYear, recentLastPercent } = yearEnergyData || {}
    return [
      { key: 'thisYear', name: '今年用能', value: yearEnergy ?? 0, unit: 'kW·h' },
      { key: 'lastYear', name: '去年用能', value: lastYearEnergy ?? 0, unit: 'kW·h' },
      {
        key: 'compare',
        name: '较去年趋势',
        value: recentLastYear ?? 0,
        percent: recentLastPercent ?? 0,
        unit: 'kW·h',
      },
    ]
  }, [yearEnergyData])
  const fetchYearEnergyContrast = useCallback(async () => {
    try {
      const res = await LightingOverview.fetchYearEnergyContrastApi()
      const { code, data } = res
      if (code === 200) {
        setYearEnergyData(data)
      }
    } catch (error) {}
  }, [])

  //   年用电分析对比
  const [yearAnalysisData, setYearAnalysisData] =
    useState<LightingOverview.ResYearAnalysisContrast>()
  const yearAnalysisContrast = useMemo(() => {
    const { lampNum, realEnergy, targetEnergy, diffCarbonEmission, carbonEmission } =
      yearAnalysisData || {}
    return [
      { key: 'lampNum', name: '灯具数量', value: lampNum ?? 0, unit: '' },
      { key: 'realEnergy', name: '实际本年能耗', value: realEnergy ?? 0, unit: 'kW·h' },
      { key: 'targetEnergy', name: '年目标能耗', value: targetEnergy ?? 0, unit: 'kW·h' },
      {
        key: 'diffCarbonEmission',
        name: '年能耗产生碳排放',
        value: carbonEmission ?? 0,
        unit: 't',
      },
      {
        key: 'carbonEmission',
        name: '年能耗节省碳排放',
        value: diffCarbonEmission ?? 0,
        unit: 't',
      },
    ]
  }, [yearAnalysisData])
  const fetchYearAnalysisContrast = useCallback(
    async (params: LightingOverview.ReqYearAnalysisContrast) => {
      try {
        const res = await LightingOverview.fetchYearAnalysisContrastApi(params)
        const { code, data } = res
        if (code === 200) {
          setYearAnalysisData(data)
        }
      } catch (error) {}
    },
    [],
  )
  const [yearTargetEnergy, setYearTargetEnergy] = useState<LightingOverview.ResYearTargetEnergy>()
  const fetchYearTargetEnergy = useCallback(async () => {
    try {
      const res = await LightingOverview.fetchYearTargetEnergyApi()
      const { code, data } = res
      if (code === 200) {
        setYearTargetEnergy(data)
      }
    } catch (error) {}
  }, [])

  const updateYearTargetEnergy = useCallback(
    async (params: LightingOverview.ResYearTargetEnergy, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingOverview.updateYearTargetEnergyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    fetchRecentEnergyContrast,
    recentEnergyContrast,
    fetchYearEnergyContrast,
    yearEnergyContrast,
    fetchYearAnalysisContrast,
    yearAnalysisContrast,
    fetchYearTargetEnergy,
    yearTargetEnergy,
    updateYearTargetEnergy,
  }
}

export function useEnergyOverview() {
  const [energyOverview, setEnergyOverview] = useState<LightingOverview.ResEnergyOverview[]>([])
  const energyChartData = useMemo(() => {
    return {
      xAxis: energyOverview?.map((item) => item.statTime) ?? [],
      data: energyOverview?.map((item) => item.totalKwh) ?? [],
    }
  }, [energyOverview])
  const fetchEnergyOverview = useCallback(async (params: LightingOverview.ReqEnergyOverview) => {
    try {
      const res = await LightingOverview.fetchEnergyOverviewApi(params)
      const { code, data } = res
      if (code === 200) {
        setEnergyOverview(data)
      }
    } catch (error) {}
  }, [])
  return {
    energyOverview,
    fetchEnergyOverview,
    energyChartData,
  }
}

export function useDeviceAlarm() {
  const [deviceAlarm, setDeviceAlarm] = useState<LightingOverview.ResDeviceAlarm[]>([])

  const fetchDeviceAlarm = useCallback(async () => {
    try {
      const res = await LightingOverview.fetchDeviceAlarmApi()
      const { code, data } = res
      if (code === 200) {
        setDeviceAlarm(data)
      }
    } catch (error) {}
  }, [])

  return {
    deviceAlarm,
    setDeviceAlarm,
    fetchDeviceAlarm,
  }
}
