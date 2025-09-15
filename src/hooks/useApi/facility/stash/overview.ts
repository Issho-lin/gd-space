/*
 * @Author: linqibin
 * @Date: 2023-08-15 08:34:18
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 11:26:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashOverview } from '@/api/facility'
import { useCallback, useMemo, useState } from 'react'

export function useStashOverviewApi() {
  const [stagnantPeriodMaterial, setStagnantPeriodMaterial] = useState<
    StashOverview.ResStagnantPeriodMaterial[]
  >([])

  const getStagnantPeriodMaterial = useCallback(async (params: StashOverview.ReqStashOverview) => {
    try {
      const res = await StashOverview.getStagnantPeriodMaterialApi(params)
      const { code, data } = res
      if (code === 200) {
        setStagnantPeriodMaterial(data)
      }
    } catch (error) {}
  }, [])

  const [stashWarning, setStashWarning] = useState<StashOverview.ResStashWarning[]>([])

  const getStashWarning = useCallback(async (params: StashOverview.ReqStashOverview) => {
    try {
      const res = await StashOverview.getStashWarningApi(params)
      const { code, data } = res
      if (code === 200) {
        setStashWarning(data)
      }
    } catch (error) {}
  }, [])

  const [xAxis, setXAxis] = useState<string[]>([])
  const [series, setSeries] = useState<{
    inBoundQty: number[]
    outBoundQty: number[]
  }>({
    inBoundQty: [],
    outBoundQty: [],
  })

  const getInOutBoundTrend = useCallback(async (params: StashOverview.ReqInOutBoundTrend) => {
    try {
      const res = await StashOverview.getInOutBoundTrendApi(params)
      const { code, data } = res
      if (code === 200) {
        setXAxis(data.map((item) => item.dayTime))
        setSeries({
          inBoundQty: data.map((item) => item.inBoundQty),
          outBoundQty: data.map((item) => item.outBoundQty),
        })
      }
    } catch (error) {}
  }, [])

  const [dueMaterial, setDueMaterial] = useState<StashOverview.ResDueMaterial[]>([])
  const getDueMaterial = useCallback(async (params: StashOverview.ReqStashOverview) => {
    try {
      const res = await StashOverview.getDueMaterialApi(params)
      const { code, data } = res
      if (code === 200) {
        setDueMaterial(
          data.map((item, index) => ({
            ...item,
            index,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [basicStatistics, setBasicStatistics] = useState<StashOverview.ResStashBasicStatistics>()

  const getStashBasicStatistics = useCallback(async (params: StashOverview.ReqStashOverview) => {
    try {
      const res = await StashOverview.getStashBasicStatisticsApi(params)
      const { code, data } = res
      if (code === 200) {
        setBasicStatistics(data)
      }
    } catch (error) {}
  }, [])

  return {
    stagnantPeriodMaterial,
    getStagnantPeriodMaterial,
    stashWarning,
    getStashWarning,
    xAxis,
    series,
    getInOutBoundTrend,
    dueMaterial,
    getDueMaterial,
    basicStatistics,
    getStashBasicStatistics,
  }
}

export function useStashListByProjects() {
  const [storehouseList, setStorehouseList] = useState<StashOverview.ResStorehouseList[]>([])
  const getStorehouseListByProjectIds = useCallback(async (params: { projectIds: number[] }) => {
    try {
      const res = await StashOverview.getStorehouseListByProjectIdsApi(params)
      const { code, data } = res
      if (code === 200) {
        setStorehouseList(data)
      }
    } catch (error) {}
  }, [])

  const storehouseOpts = useMemo(() => {
    return storehouseList.map((item) => ({
      value: item.id,
      label: item.storehouseName,
      code: item.storehouseCode,
    }))
  }, [storehouseList])

  return {
    storehouseList,
    getStorehouseListByProjectIds,
    storehouseOpts,
  }
}
