/*
 * @Author: linqibin
 * @Date: 2024-09-06 17:25:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-30 18:02:51
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyMonitor } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useEnergyMonitorApi() {
  const {
    runAsync: getEnergyMonitorPages,
    data: { total = 0, data: pageData = [] } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: EnergyMonitor.ReqEnergyMonitorPages) => {
      const res = await EnergyMonitor.getEnergyMonitorPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        return data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  return {
    getEnergyMonitorPages,
    total,
    pageData,
    pageLoading,
  }
}
