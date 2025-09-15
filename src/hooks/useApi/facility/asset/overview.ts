/*
 * @Author: liuyue
 * @Date: 2023-06-14 14:41:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:15:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetOverview } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useOverview() {
  const [statistics, setStatistics] = useState<any>({
    total: 0,
    retiredCount: 0,
    statisticsVOList: [],
  })
  const [assetOverview, setAssetOverview] = useState()
  const [maintenanceRate, setMaintenanceRate] = useState()

  const fetchAssetOverview = useCallback(async (params: AssetOverview.Overview) => {
    try {
      const res: any = await AssetOverview.fetchAssetOverviewApi(params)
      const { code, data } = res
      if (code === 200) {
        setStatistics(data)
        setAssetOverview(
          data?.statisticsVOList?.map((item: any) => {
            return {
              name: item?.assetStatus,
              value: item?.sum,
            }
          }) || [],
        )
      }
    } catch (error) {}
  }, [])

  const fetchMaintenanceRate = useCallback(async (params: AssetOverview.Overview) => {
    try {
      const res: any = await AssetOverview.fetchMaintenanceRateApi(params)
      const { code, data } = res
      if (code === 200) {
        setMaintenanceRate(data)
      }
    } catch (error) {}
  }, [])

  return {
    statistics,
    assetOverview,
    fetchAssetOverview,
    fetchMaintenanceRate,
    maintenanceRate,
  }
}

export function useAssetDeviceStatistics() {
  const [statistics, setStatistics] = useState<AssetOverview.ResDeviceLedgerStatistics>({
    total: 0,
    statisticsVOList: [],
  })

  const { run: fetchStatistics, loading } = useRequest(async (params: AssetOverview.DeviceLedgerStatistics) => {
    try {
      const res = await AssetOverview.fetchDeviceLedgerStatisticsApi(params)
      const { code, data } = res
      if (code === 200) {
        setStatistics(data)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    statistics,
    fetchStatistics,
    loading
  }
}
