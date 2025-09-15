/*
 * @Author: liuyue
 * @Date: 2023-06-02 16:09:43
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-02 16:52:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { LightingEnergy } from '@/api/lighting'
import { useCallback, useState } from 'react'

export function useLightingEnergyApi() {
  const [trendData, setTrendData] = useState<any>()

  const fetchTrendData = useCallback(async (params: LightingEnergy.Trend) => {
    try {
      const res: any = await LightingEnergy.fetchTrendApi(params)
      const { code, data } = res
      if (code === 200) {
        setTrendData({
          xData: data?.map((item: { statTime: any }) => item.statTime) || [],
          yData: data?.map((item: { totalKwh: any }) => item.totalKwh) || [],
        })
      }
    } catch (error) {}
  }, [])

  const [yearData, setYearData] = useState<any>()

  const fetchYearData = useCallback(async (params: { year: string }) => {
    try {
      const res: any = await LightingEnergy.fetchYearApi(params)
      const { code, data } = res
      if (code === 200) {
        setYearData({
          xData: data?.currentYear?.map((item: { month: any }) => item.month) || [],
          currentYear: data?.currentYear?.map((item: { totalKwh: any }) => item.totalKwh) || [],
          lastYear: data?.lastYear?.map((item: { totalKwh: any }) => item.totalKwh) || [],
        })
      }
    } catch (error) {}
  }, [])

  const [moonData, setMoonData] = useState<any>()

  const fetchMoonData = useCallback(async (params: LightingEnergy.Moon) => {
    try {
      const res: any = await LightingEnergy.fetchMoonApi(params)
      const { code, data } = res
      if (code === 200) {
        setMoonData({
          xData:
            data?.currentEnergy?.map(
              (item: { analysisDimension: any }) => item.analysisDimension,
            ) || [],
          currentEnergy:
            data?.currentEnergy?.map((item: { totalEnergy: any }) => item.totalEnergy) || [],
          lastTimeEnergy:
            data?.lastTimeEnergy?.map((item: { totalEnergy: any }) => item.totalEnergy) || [],
        })
      }
    } catch (error) {}
  }, [])

  return {
    trendData,
    fetchTrendData,
    yearData,
    fetchYearData,
    moonData,
    fetchMoonData,
  }
}
