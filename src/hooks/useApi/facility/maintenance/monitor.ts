/*
 * @Author: linqibin
 * @Date: 2024-01-18 16:19:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 09:42:08
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { MaintenanceMonitor } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useMaintenceRecordApi() {
  const [recordStatistics, setRecordStatistics] =
    useState<MaintenanceMonitor.ResMaintenanceMonitorStatistics>()
  const { run: queryMaintenanceMonitorStatistics, loading: statLoading } = useRequest(async (params: { bussType: 1 | 2 }) => {
    try {
      const res = await MaintenanceMonitor.queryMaintenanceMonitorStatisticsApi(params)
      const { code, data } = res
      if (code === 200) {
        setRecordStatistics(
          data ?? {
            allNum: 0,
            notStartedNum: 0,
            progressNum: 0,
            finishedNum: 0,
            expirationNum: 0,
            closedNum: 0,
          },
        )
      }
    } catch (error) {}
  }, { manual: true })
  const [total, setTotal] = useState<number>(0)
  const [monitorPage, setMonitorPage] = useState<MaintenanceMonitor.ResMaintenanceMonitorPage[]>([])
  const { run: fetchMaintenanceMonitorPages, loading } = useRequest(
    async (params: MaintenanceMonitor.ReqMaintenanceMonitorPage) => {
      try {
        const res = await MaintenanceMonitor.fetchMaintenanceMonitorPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setMonitorPage(data.records)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const closeMaintenanceMonitorTask = useRequest(
    async (params: MaintenanceMonitor.ReqMaintenanceMonitorClose, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenanceMonitor.closeMaintenanceMonitorTaskApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const queryMaintenanceMonitorDetail = useCallback(
    async (
      params: { id: number; bussType: number },
      onSuccess?: (data: MaintenanceMonitor.ResMaintenanceMonitorrDetail) => void,
    ) => {
      try {
        const res = await MaintenanceMonitor.queryMaintenanceMonitorDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    [],
  )
  const [monitorTaskPages, setMonitorTaskPages] = useState<
    MaintenanceMonitor.ResMaintenanceMonitorrTaskPages[]
  >([])
  const queryMaintenanceMonitorTaskPages = useCallback(
    async (params: MaintenanceMonitor.ReqMaintenanceMonitorrTaskPages) => {
      try {
        const res = await MaintenanceMonitor.queryMaintenanceMonitorTaskPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setMonitorTaskPages(data)
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    loading,
    monitorTaskPages,
    monitorPage,
    recordStatistics,
    statLoading,
    queryMaintenanceMonitorStatistics,
    fetchMaintenanceMonitorPages,
    closeMaintenanceMonitorTask,
    queryMaintenanceMonitorDetail,
    queryMaintenanceMonitorTaskPages,
  }
}
