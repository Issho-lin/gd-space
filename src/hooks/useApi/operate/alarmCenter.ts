/*
 * @Author: liuyue
 * @Date: 2023-04-23 11:31:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:33:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { AlarmCenter } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

function loop(tree: any[]) {
  const data: any[] = tree.map((item) => {
    return {
      ...item,
      key: item.code || item.id,
      title: item.name,
      children: item.children && item.children?.length !== 0 ? loop(item.children) : [],
    }
  })
  return data
}
export function useAlarmCenterApi() {
  const [alarmTreeList, setAlarmTreeList] = useState<any[]>([])

  const fetchAlarmTreeList = useCallback(async () => {
    try {
      const res: any = await AlarmCenter.fetchAlarmTreeListApi()
      const { code, data } = res
      if (code === 200) {
        const datas: any = loop(data)
        setAlarmTreeList(datas || [])
      }
    } catch (error) {}
  }, [])

  return {
    alarmTreeList,
    fetchAlarmTreeList,
  }
}

export function useAlarmToWorkOrder() {
  const dispatchAlarmToWorkOrder = useRequest(
    async (params: AlarmCenter.ReqAlarmToWorkOrder, onSuccess?: (data: number) => void) => {
      try {
        const res = await AlarmCenter.alarmToWorkOrderApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
          return data
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const dispatchAlarmToWorkOrderStatus = useRequest(
    async (params: AlarmCenter.ReqAlarmToWorkOrderStatus, onSuccess?: VoidFunction) => {
      try {
        const res = await AlarmCenter.alarmToWorkOrderStatusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const dispatchAlarmToWorkOrderFill = useRequest(
    async (
      params: { id: number; tempContent: string; code?: string },
      onSuccess?: (res: string) => void,
    ) => {
      try {
        const res = await AlarmCenter.alarmToWorkOrderFillApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    dispatchAlarmToWorkOrder,
    dispatchAlarmToWorkOrderFill,
    dispatchAlarmToWorkOrderStatus,
  }
}
