/*
 * @Author: linqibin
 * @Date: 2023-07-07 09:10:13
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 14:54:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WorkOrderPool } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useEffect, useState } from 'react'
import { downloadExcel } from '@/utils/file'

export function useWorkOrderPoolApi() {
  const [total, setTotal] = useState(0)
  const [workOrderPool, setWorkOrderPool] = useState<WorkOrderPool.ResWorkOrderPool[]>([])
  const { runAsync: getWorkOrderPoolPages, loading } = useRequest(
    async (params: WorkOrderPool.ReqWorkOrderPoolPages & PageType) => {
      try {
        const res = await WorkOrderPool.getWorkOrderPoolPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total ?? 0)
          setWorkOrderPool(data.data ?? [])
          return data
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const { run: exportExcel, loading: exportLoading } = useRequest(
    async (params: WorkOrderPool.ReqWorkOrderPoolPages) => {
      try {
        const res: any = await WorkOrderPool.exportWorkOrderListApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  return {
    total,
    workOrderPool,
    loading,
    getWorkOrderPoolPages,
    exportExcel,
    exportLoading,
  }
}

export function useWorkOrderStatusList(config?: { immediately?: boolean }) {
  const [workOrderStatusList, setWorkOrderStatusList] = useState<
    OptionsType<WorkOrderPool.ResWorkOrderStatus>[]
  >([])
  const getWorkOrderStatusList = useCallback(async (params?: WorkOrderPool.ReqWorkOrderStatus) => {
    try {
      const res = await WorkOrderPool.getWorkOrderStatusApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkOrderStatusList(
          (data ?? []).map((item) => ({
            label: item.businessName,
            value: item.businessCode,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])

  useEffect(() => {
    if (!config || config.immediately) {
      getWorkOrderStatusList()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    workOrderStatusList,
    getWorkOrderStatusList,
  }
}

export function useWorkOrderTrack() {
  const [workOrderTrack, setWorkOrderTrack] = useState<
    WorkOrderPool.ResWorkOrderTrack['workOrderTrackInfoVOList']
  >([])
  const [currentHandler, setCurrentHandler] =
    useState<WorkOrderPool.ResWorkOrderTrack['currentHandler']>()
  const getWorkOrderTrack = useCallback(async (params: { id: number }) => {
    try {
      const res = await WorkOrderPool.getWorkOrderTrackApi(params)
      const { code, data } = res
      if (code === 200) {
        // console.log(data?.workOrderTrackInfoVOList)
        setWorkOrderTrack(data?.workOrderTrackInfoVOList ?? [])
        setCurrentHandler(data?.currentHandler)
      }
    } catch (error) {}
  }, [])

  return {
    workOrderTrack,
    currentHandler,
    getWorkOrderTrack,
  }
}
