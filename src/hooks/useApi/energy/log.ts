/*
 * @Author: linqibin
 * @Date: 2024-05-15 10:26:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-16 10:07:04
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyLog } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useEnergyLogApi() {
  const {
    run: getOperationLog,
    data: logList = [],
    loading: logLoading,
  } = useRequest(
    async (params: EnergyLog.ReqOperationLog) => {
      const res = await EnergyLog.getOperationLogApi(params)
      if (res.code === 200) {
        return res.data ?? []
      }
      return []
    },
    { manual: true },
  )

  return {
    getOperationLog,
    logList,
    logLoading,
  }
}
