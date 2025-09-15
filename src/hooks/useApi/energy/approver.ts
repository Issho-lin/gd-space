/*
 * @Author: linqibin
 * @Date: 2024-05-16 17:33:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-17 11:41:37
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyApprover } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useApproverApi() {
  const {
    run: getApproverPages,
    loading: pageLoading,
    data: approverPages = [],
  } = useRequest(
    async (params: { projectId: number }) => {
      const res = await EnergyApprover.getApproverPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { run: updateStatus, loading: updateLoading } = useRequest(
    async (params: EnergyApprover.ReqUpdateStatus, onSuccess?: VoidFunction) => {
      const res = await EnergyApprover.updateStatusApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: getHandler, data: handlerList } = useRequest(
    async (params: { setId: number; projectId: number }) => {
      const res = await EnergyApprover.getHandlerApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { run: setHandler, loading: confirmLoading } = useRequest(
    async (params: EnergyApprover.ReqSetHandler[], onSuccess?: VoidFunction) => {
      const res = await EnergyApprover.setHandlerApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getApproverPages,
    pageLoading,
    approverPages,
    updateStatus,
    updateLoading,
    getHandler,
    handlerList,
    setHandler,
    confirmLoading,
  }
}
